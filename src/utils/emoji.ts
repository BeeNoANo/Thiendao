/**
 * Tách ID từ chuỗi Custom Emoji để dùng cho Button/SelectMenu
 * Input: "<:TrucCoDan:1441820521195901081>" -> Output: "1441820521195901081"
 * Input: "⚔️" -> Output: "⚔️"
 */
export const getEmojiId = (emojiString: string): string => {
  const match = emojiString.match(/<a?:.+?:(\d+)>/);
  return match ? match[1] : emojiString;
};
