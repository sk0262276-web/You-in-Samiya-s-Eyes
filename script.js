// One line per friend. Keys are lowercase names.
const notes = {
  "madhushree": "You are the most hardworking, determined, intelligent and supportive friend.. actually, you are so amazing that it feels like you're out of my range..\nKeep shining, cutie.",
  "anindya": "You are a soft and sweet, respectful, energetic, hardworking, intelligent and supportive friend.\nI never want to lose you..",
  "prithvijit": "You are that one friend whom I can tell anything. You are funny, intelligent and the chillest person I have ever met..",
  "shreyashri": "You are the sweetest friend I ever met. And you were friendly and supportive to me for no reason..\nThank you for existing..",
  "jhilik": "You are a girl that no one can hate. Too sweet, supportive and straightforward (your best quality). I love the way you are always ready to help others.\nThank you for existing..",
  "mili": "You are a precious gift that Allah gave me. I don't know what I did so good that I got a chance to meet you.\nThank you for existing.. I never want to lose you..",
  "trisha": "You are tooo cute, beautiful, lovely, supportive, intelligent and a precious person..\nI just love your presence in my life.",
  "tiyasha": "The most stylish person I have ever met. You are just effortlessly elegant.\nThank you for being my friend.",
  "debayan": "You are a matter of research to me..\nStill, one point I have got about you is that you have knowledge but you don't make others feel inferior for that.. instead, you help others to grow.. and that is very impressive..",
  "roji": "You are a very knowledgeable, hardworking, sweet, friendly and beautiful girl. I like your explanations on DSA topics.. umm, and I like your long hair too.",
  "muskan": "You are the only reason my school life was great. Now I'm in my college, and I still miss you there..",
  "saniya": "You are a beautiful, friendly, intelligent and talented person. You have great leadership qualities, and you make amazing edits. You are too extraordinary for me to explain..\nKeep shining.",
  "debabrata": "You are a hardworking and supportive class representative. I respect your work and appreciate your efforts.",
  "soumi": "Why did you change your college? I miss you so much..\nIn the next life, please be my childhood to old-age friend..",
  "diti": "You are a very beautiful, sweet, supportive, intelligent and hardworking person..\nKeep shining.",
  "khusboo": "First of all.. you are amazing from every aspect.. beautiful, kind, friendly and hardworking.. thank you for existing..\nAnd I like your hair so much.. keep shining, cutie.",
  "khushboo": "First of all.. you are amazing from every aspect.. beautiful, kind, friendly and hardworking.. thank you for existing..\nAnd I like your hair so much.. keep shining, cutie.",
  "jayed": "You always listened to all my bakwas throughout the year..\nThank you for that..",
  "minara": "you are the reasom of my life, I exist beacous of you..you re the person i love the most.",
  "sohana": "my cutie pie rasmalai..if my life was a daal you are the tadka on that.. seriously my life is incomplete witout without you..\nmummy papa ki taraf ye mere liye best gift tha..",
  "amina": "my rasmalai..main chahti hoon ki allah tumhe duniya ki saari khusiya de..i love you so much",
  "demon slayer": "I love you."
};
const fallback = "I haven't written yours yet. Or maybe you typed your name differently? Try your first name, or come and ask me.";
document.getElementById('f').addEventListener('submit', e => {
  e.preventDefault();
  const typed = document.getElementById('name').value.trim().replace(/\s+/g,' ');
  if (!typed) return;
  const key = typed.toLowerCase();
  const box = document.getElementById('note');
  document.getElementById('hi').textContent = 'Dear ' + typed.charAt(0).toUpperCase() + typed.slice(1) + ',';
  document.getElementById('msg').textContent = Object.hasOwn(notes,key) ? notes[key] : fallback;
  document.getElementById('sign').hidden = false;
  box.hidden = false;
  box.classList.remove('show'); void box.offsetWidth; box.classList.add('show');
});
