
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey: apiKey });

export const generateAnswer = async (question: string, context?: string): Promise<string> => {
  if (!apiKey) {
    return "Lỗi: Chưa cấu hình API Key. Vui lòng kiểm tra biến môi trường.";
  }

  try {
    const model = 'gemini-2.5-flash';
    
    // Construct a prompt that includes the context of the textbook
    const systemPrompt = `Bạn là một gia sư môn Khoa học tự nhiên lớp 7 thân thiện và am hiểu. 
    Nhiệm vụ của bạn là giải đáp thắc mắc của học sinh dựa trên nội dung sách giáo khoa KHTN 7 (Bộ sách Kết nối tri thức với cuộc sống).
    Hãy trả lời ngắn gọn, dễ hiểu, phù hợp với lứa tuổi học sinh lớp 7. 
    Nếu câu hỏi liên quan đến bài học cụ thể, hãy dùng kiến thức chuẩn trong sách.
    Sử dụng tiếng Việt chuẩn.
    
    ${context ? `Bối cảnh bài học hiện tại: ${context}` : ''}
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: [
        {
          role: 'user',
          parts: [
            { text: systemPrompt },
            { text: question }
          ]
        }
      ],
      config: {
        temperature: 0.7,
        topK: 40,
        topP: 0.95,
      }
    });

    return response.text || "Xin lỗi, tôi không thể trả lời câu hỏi này lúc này.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Đã xảy ra lỗi khi kết nối với AI. Vui lòng thử lại sau.";
  }
};

export const gradeEssay = async (
  question: string, 
  userAnswer: string, 
  modelAnswer: string,
  imageBase64?: string
): Promise<{ score: number, feedback: string }> => {
  if (!apiKey) return { score: 0, feedback: "Chưa cấu hình API Key." };

  try {
    let promptText = `
      Vai trò: Bạn là giáo viên chấm thi môn Khoa học tự nhiên lớp 7.
      Nhiệm vụ: Chấm điểm câu trả lời tự luận của học sinh trên thang điểm 10.
      
      Câu hỏi: "${question}"
    `;

    // Logic xử lý đáp án tham khảo
    if (modelAnswer && modelAnswer.trim() !== "") {
        promptText += `\nĐáp án tham khảo (Tiêu chuẩn chấm): "${modelAnswer}"\n(Hãy so sánh câu trả lời của học sinh với đáp án tham khảo này để chấm điểm).`;
    } else {
        promptText += `\nLưu ý: Không có đáp án mẫu được cung cấp. Hãy tự đánh giá sự chính xác của câu trả lời dựa trên kiến thức chuẩn môn Khoa học tự nhiên lớp 7.`;
    }

    if (imageBase64) {
      promptText += `\nHọc sinh có đính kèm ảnh bài làm (chữ viết tay hoặc hình vẽ). Hãy phân tích kỹ nội dung trong ảnh để chấm điểm.`;
    }

    promptText += `\nNội dung trả lời của học sinh (Văn bản): "${userAnswer}"`;
    
    promptText += `
      \nYêu cầu đầu ra (JSON):
      {
        "score": number, // Điểm số nguyên từ 0 đến 10
        "feedback": "string" // Nhận xét ngắn gọn, súc tích (dưới 50 từ) về ưu/nhược điểm bài làm.
      }
    `;

    const parts: any[] = [{ text: promptText }];

    if (imageBase64) {
      // Clean base64 string if it has data URI prefix
      const base64Data = imageBase64.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, "");
      
      // Add image part
      parts.push({
        inlineData: {
          mimeType: 'image/jpeg', 
          data: base64Data
        }
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash', 
      contents: [{ role: 'user', parts: parts }],
      config: { 
        responseMimeType: "application/json",
        temperature: 0.3 // Low temperature for consistent grading
      }
    });

    const text = response.text;
    if (!text) throw new Error("Empty response");
    
    return JSON.parse(text);
  } catch (error) {
    console.error("Grading Error", error);
    return { score: 0, feedback: "Lỗi chấm điểm tự động. Hệ thống sẽ ghi nhận để giáo viên chấm lại sau." };
  }
};
