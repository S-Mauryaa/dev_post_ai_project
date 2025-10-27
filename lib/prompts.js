export function linkedinPrompt(userText, courseName, facultyName, hashtagCount) {
  return `Write a professional, story-style LinkedIn caption for a student learning ${courseName} under ${facultyName}. 

The student studied: ${userText}

Requirements:
- Write in first person, engaging story format
- Include the course name (${courseName}) naturally in the post
- Mention the instructor (${facultyName}) with appreciation
- Include a short code snippet or technical example if relevant
- Keep tone professional yet relatable
- Use minimal emojis (2-3 maximum)
- Add exactly ${hashtagCount} relevant hashtags at the end
- Length: 150-250 words

Make it inspiring and shareable!`;
}

export function xPrompt(userText, courseName, facultyName, hashtagCount) {
  return `Generate a concise X (Twitter) post within 280 characters about learning ${userText} in ${courseName} with ${facultyName}.

Requirements:
- Under 280 characters (strict)
- Mention the course and instructor naturally
- Include exactly ${hashtagCount} relevant hashtags
- Make it engaging and tweet-worthy
- Use emojis sparingly (1-2 max)

Keep it punchy and exciting!`;
}

export function bonusPrompt(userText, courseName, facultyName, hashtagCount) {
  return `Create a short, high-engagement tech tweet idea related to ${userText} that a ${courseName} student would post.

Requirements:
- Make it relatable to other learners
- Can be a tip, insight, or interesting observation
- Should work as a standalone tweet
- 200-280 characters
- Include exactly ${hashtagCount} hashtags
- Make it shareable and valuable

Focus on value and engagement!`;
}
