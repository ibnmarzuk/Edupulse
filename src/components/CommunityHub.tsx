import { useState, FormEvent } from 'react';
import { MessageSquare, ThumbsUp, Send, Users, Sparkles, BookOpen, Heart, Award, ArrowRight } from 'lucide-react';
import { ForumPost, ForumReply } from '../types';
import { INITIAL_FORUM_POSTS } from '../data';

interface CommunityHubProps {
  posts: ForumPost[];
  onAddPost: (post: ForumPost) => void;
  onAddReply: (postId: string, reply: ForumReply) => void;
}

export default function CommunityHub({ posts, onAddPost, onAddReply }: CommunityHubProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activePost, setActivePost] = useState<ForumPost | null>(posts[0] || null);

  // New Post Form
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newPostCategory, setNewPostCategory] = useState<ForumPost['category']>('Academics');
  const [showCreateForm, setShowCreateForm] = useState(false);

  // New Reply State
  const [replyText, setReplyText] = useState('');

  // Live Chat Lobby simulation states
  const [chatMessages, setChatMessages] = useState<{ sender: string; text: string; time: string; avatar: string }[]>([
    { sender: 'Fatima Yar\'Adua', text: "Hey guys! Who is studying the electromagnetism formulas for WAEC tomorrow?", time: '11:27', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80' },
    { sender: 'Mustapha Gombe', text: "Me! Focus closely on magnetic flux, force on charge (F=qvB) and inductors calculations.", time: '11:28', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80' },
  ]);
  const [lobbyInputMsg, setLobbyInputMsg] = useState('');

  // Categories list
  const categories = ['All', 'Academics', 'JAMB', 'Scholarships', 'University Life', 'Islamic Discussions', 'IT & Design'];

  // Filter posts
  const filteredPosts = selectedCategory === 'All'
    ? posts
    : posts.filter(p => p.category === selectedCategory);

  // Submit New Post
  const handleComposePost = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newContent) {
      alert("Please enter title and content!");
      return;
    }

    const createdPost: ForumPost = {
      id: 'fp_' + Date.now(),
      title: newTitle,
      content: newContent,
      authorName: 'Adebayo Kunle',
      authorRole: 'Student',
      category: newPostCategory,
      likes: 1,
      repliesCount: 0,
      date: new Date().toISOString().split('T')[0],
      replies: []
    };

    onAddPost(createdPost);
    setActivePost(createdPost);
    setNewTitle('');
    setNewContent('');
    setShowCreateForm(false);
  };

  // Submit New Reply to Thread
  const handleComposeReply = (e: FormEvent) => {
    e.preventDefault();
    if (!activePost || !replyText) return;

    const newReply: ForumReply = {
      id: 'fr_' + Date.now(),
      content: replyText,
      authorName: 'Adebayo Kunle',
      authorRole: 'Student',
      date: new Date().toISOString().split('T')[0]
    };

    onAddReply(activePost.id, newReply);
    setReplyText('');

    // Trigger immediate simulated response
    setTimeout(() => {
      const autoComment: ForumReply = {
        id: 'fr_sim_' + Date.now(),
        content: `Thanks Adebayo! That's a helpful perspective. Let's research more in our upcoming group coaching.`,
        authorName: 'Moderator Musa',
        authorRole: 'Advisor',
        date: new Date().toISOString().split('T')[0]
      };
      onAddReply(activePost.id, autoComment);
    }, 1500);
  };

  // Upvote/Like Post Thread
  const handleUpvotePost = (postId: string) => {
    // Local simulation for immediate UX feedback
    if (activePost && activePost.id === postId) {
      setActivePost({ ...activePost, likes: activePost.likes + 1 });
    }
    const target = posts.find(p => p.id === postId);
    if (target) {
      target.likes += 1;
    }
  };

  // Send Direct Peer Chat Lobby message
  const handleSendLobbyMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!lobbyInputMsg) return;

    const newMsg = {
      sender: 'Adebayo Kunle',
      text: lobbyInputMsg,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'
    };

    setChatMessages(prev => [...prev, newMsg]);
    setLobbyInputMsg('');

    // Trigger instant mock peer conversation response
    setTimeout(() => {
      const answers = [
        "Let's practice calculations on the CBT exam page! It helped my speed for WAEC.",
        "Totally agree. I am also working on Dr. Amina's health assignment tonight.",
        "Is anyone attending Sheikh Abdullah's Tajweed webinar tomorrow?",
      ];
      const randomMsg = answers[Math.floor(Math.random() * answers.length)];
      setChatMessages(prev => [
        ...prev,
        {
          sender: 'Mustapha Gombe',
          text: randomMsg,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
        }
      ]);
    }, 1500);
  };

  return (
    <div id="community-hub" className="max-w-6xl mx-auto p-2 space-y-6 scroll-mt-20">
      
      {/* Search & Topic Selector */}
      <div className="flex flex-wrap gap-2 justify-center bg-gray-50 p-2.5 rounded-xl border border-gray-200">
        {categories.map((cat) => (
          <button
            key={cat}
            id={`tab-forum-cat-${cat.replace(/\s+/g, '-')}`}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`py-2 px-3.5 rounded-lg text-xs font-bold font-button transition-all ${
              selectedCategory === cat
                ? 'bg-primary text-white shadow-xs'
                : 'bg-white hover:bg-gray-100 text-gray-700 border border-gray-200'
            }`}
          >
            {cat === 'All' ? '📌 ALL CONVERSATIONS' : cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Threads lists and Create triggers (Column 4 of 12) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex justify-between items-center bg-white p-1 rounded-xl">
            <h2 className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest">Active threads ({filteredPosts.length})</h2>
            <button
              id="btn-trigger-compose-post"
              type="button"
              onClick={() => setShowCreateForm(prev => !prev)}
              className="text-xs bg-success hover:bg-emerald-600 text-white py-1.5 px-3 rounded-lg font-button font-bold transition-all"
            >
              Compose Thread
            </button>
          </div>

          {/* Form container if visible */}
          {showCreateForm && (
            <form onSubmit={handleComposePost} className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3.5 shadow-xs">
              <h3 className="font-heading font-black text-xs text-gray-900 border-b pb-1">Start Academic discussion</h3>
              <div>
                <label className="block text-[10px] text-gray-500 font-mono font-bold mb-0.5">Topic Heading</label>
                <input
                  id="forum-new-title"
                  type="text"
                  placeholder="e.g., Best physics mechanics Nelkon pages?"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full text-xs font-sans p-2 rounded-lg border bg-white focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] text-gray-500 font-mono font-bold mb-0.5">Category Channel</label>
                  <select
                    id="forum-new-category"
                    value={newPostCategory}
                    onChange={(e) => setNewPostCategory(e.target.value as any)}
                    className="w-full text-xs font-sans p-2 rounded-lg border bg-white focus:ring-1 focus:ring-primary"
                  >
                    <option value="Academics">Academics</option>
                    <option value="JAMB">JAMB</option>
                    <option value="Scholarships">Scholarships</option>
                    <option value="University Life">University Life</option>
                    <option value="Islamic Discussions">Islamic Discussions</option>
                    <option value="IT & Design">IT & Design</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-gray-500 font-mono font-bold mb-0.5">Discussion Content</label>
                <textarea
                  id="forum-new-content"
                  placeholder="Elaborate study points, share links or ask for peers reviews..."
                  value={newContent}
                  onChange={(e) => setNewContent(e.target.value)}
                  className="w-full text-xs font-sans p-2 rounded-lg border bg-white focus:ring-1 focus:ring-primary min-h-[80px]"
                />
              </div>

              <button
                id="btn-submit-post-thread"
                type="submit"
                className="w-full bg-primary text-white font-button font-bold text-xs py-2 rounded-lg"
              >
                Launch Thread Topic
              </button>
            </form>
          )}

          {/* Core lists */}
          <div className="space-y-2.5 max-h-[450px] overflow-y-auto pr-1">
            {filteredPosts.map((p) => {
              const belongs = activePost?.id === p.id;
              return (
                <div
                  key={p.id}
                  id={`post-card-${p.id}`}
                  onClick={() => setActivePost(p)}
                  className={`p-3.5 rounded-xl border cursor-pointer transition-all ${
                    belongs
                      ? 'bg-blue-50 border-primary shadow-xs'
                      : 'bg-white hover:bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="flex justify-between items-start gap-2">
                    <span className="bg-primary/10 text-primary font-mono text-[9px] px-1.5 py-0.5 rounded font-bold">
                      {p.category}
                    </span>
                    <span className="text-[10px] text-gray-400 font-mono">{p.date}</span>
                  </div>
                  <h3 className="font-heading font-bold text-xs sm:text-sm text-gray-900 mt-1.5 line-clamp-2">
                    {p.title}
                  </h3>
                  <div className="flex items-center gap-4 text-[10px] text-gray-400 font-mono pt-2.5 mt-2 border-t border-gray-100">
                    <span className="flex items-center gap-1"><ThumbsUp className="w-3 h-3 text-primary" /> {p.likes} Upvotes</span>
                    <span className="flex items-center gap-1"><MessageSquare className="w-3 h-3" /> {p.replies.length} replies</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Center Side: Open topic workspace (Column 5 of 12) */}
        <div className="lg:col-span-5">
          {activePost ? (
            <div className="bg-white border rounded-2xl shadow-xl border-gray-100 overflow-hidden">
              
              {/* Header */}
              <div className="bg-gradient-to-r from-gray-950 to-primary p-5 text-white">
                <span className="bg-success text-white font-mono text-[9px] font-black px-1.5 py-0.5 rounded">
                  CHANNEL: {activePost.category.toUpperCase()}
                </span>
                <h1 className="font-heading text-sm sm:text-base font-bold mt-2 leading-snug">
                  {activePost.title}
                </h1>
                
                <div className="flex justify-between items-center mt-4 pt-3.5 border-t border-white/10 text-[10px] font-mono text-gray-300">
                  <span>Author: <strong className="text-white">{activePost.authorName}</strong> ({activePost.authorRole})</span>
                  <button
                    id={`btn-upvote-${activePost.id}`}
                    type="button"
                    onClick={() => handleUpvotePost(activePost.id)}
                    className="bg-white/10 hover:bg-white/20 px-2 py-1 rounded border border-white/5 flex items-center gap-1 transition-all"
                  >
                    👍 Upvote ({activePost.likes})
                  </button>
                </div>
              </div>

              {/* Central post text */}
              <div className="p-4 sm:p-5 text-xs text-gray-700 leading-relaxed bg-gray-50/50 border-b border-gray-200">
                <p>{activePost.content}</p>
              </div>

              {/* Replies Ledger lists */}
              <div className="p-4 space-y-4 max-h-[250px] overflow-y-auto">
                <h4 className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider">Responses in thread</h4>
                
                {activePost.replies.length === 0 ? (
                  <div className="p-4 text-center text-gray-400 italic text-[11px] font-sans">
                    No solutions posted yet. Write a constructive answer to assist this student guide!
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {activePost.replies.map((rep) => (
                      <div key={rep.id} className="bg-white p-3 rounded-xl border border-gray-200 shadow-2xs space-y-1.5">
                        <div className="flex justify-between items-center text-[9px] font-mono text-gray-400">
                          <span><strong>{rep.authorName}</strong> ({rep.authorRole})</span>
                          <span>{rep.date}</span>
                        </div>
                        <p className="text-xs text-gray-700 font-sans leading-normal">{rep.content}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Add Answer box */}
              <form onSubmit={handleComposeReply} className="p-3 bg-white border-t flex gap-2">
                <input
                  id="forum-reply-input"
                  type="text"
                  placeholder="Post key answers, guidelines or tips..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="flex-1 text-xs font-sans p-2 rounded-lg border bg-gray-50 focus:bg-white border-gray-200 outline-hidden"
                />
                <button
                  id="btn-submit-reply"
                  type="submit"
                  className="bg-primary hover:bg-opacity-95 text-white font-button text-xs font-bold px-4 py-2 rounded-lg transition-all"
                >
                  Reply
                </button>
              </form>

            </div>
          ) : (
            <div className="bg-gray-50 border border-dashed rounded-2xl p-8 text-center text-gray-400 text-xs font-sans">
              Click a discussion thread on the left panel to load answers and commentary.
            </div>
          )}
        </div>

        {/* Right Side: Active simulated chat (Column 3 of 12) */}
        <div className="lg:col-span-3">
          <div className="bg-white border rounded-2xl border-gray-200 shadow-lg overflow-hidden flex flex-col min-h-[400px]">
            {/* Header */}
            <div className="bg-slate-900 px-4 py-3 text-white flex justify-between items-center">
              <div>
                <h3 className="font-heading font-extrabold text-[11px] tracking-wide uppercase leading-none">EduPulse Peer Chat Lobby</h3>
                <span className="text-[9px] text-emerald-400 font-mono font-bold">● Live discussion group</span>
              </div>
            </div>

            {/* Chats messages */}
            <div className="flex-1 p-3 overflow-y-auto space-y-2.5 bg-gray-50/50 h-[280px]">
              {chatMessages.map((cm, idx) => (
                <div key={idx} className="flex gap-2 text-xs leading-normal font-sans">
                  <img
                    src={cm.avatar}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="w-6 h-6 rounded-full object-cover border shrink-0 mt-0.5"
                  />
                  <div className="min-w-0 bg-white border p-2 rounded-lg shadow-2xs">
                    <div className="flex items-center gap-1 text-[9px] font-mono text-gray-400 mb-0.5">
                      <strong>{cm.sender}</strong>
                      <span>{cm.time}</span>
                    </div>
                    <p className="text-gray-700 text-[11px] leading-snug">{cm.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Direct Send */}
            <form onSubmit={handleSendLobbyMessage} className="p-2 border-t bg-white flex gap-1.5">
              <input
                id="lobby-msg-input"
                type="text"
                placeholder="Type dynamic message..."
                value={lobbyInputMsg}
                onChange={(e) => setLobbyInputMsg(e.target.value)}
                className="flex-1 text-[11px] font-sans p-1.5 rounded border border-gray-200 focus:ring-1 focus:ring-primary outline-hidden"
              />
              <button
                id="btn-send-lobby-msg"
                type="submit"
                className="bg-primary hover:bg-opacity-95 text-white p-2 rounded transition-all"
              >
                <Send className="w-3 h-3" />
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
