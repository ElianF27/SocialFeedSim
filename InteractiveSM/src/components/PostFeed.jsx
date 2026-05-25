import { useState } from "react";

export default function PostFeed({ posts = [], onInteract }) {
    
    const [expandedPostId, setExpandedPostId] = useState(null);
    

    const [commentsByPost, setCommentsByPost] = useState({});
    const [commentInput, setCommentInput] = useState("");

    const [poppingHeartId, setPoppingHeartId] = useState(null);

    const handleLike = (post) => {
        onInteract(post, "like");
        setPoppingHeartId(post.id); 
        
        
        setTimeout(() => {
            setPoppingHeartId(null);
        }, 800);
    };

    const handleCommentSubmit = (post) => {
        if (commentInput.trim() === "") return;
        
        setCommentsByPost(prev => ({
            ...prev,
            [post.id]: [...(prev[post.id] ?? []), commentInput]
        }));

        setCommentInput("");
        onInteract(post, "comment");
    };

    return (
        <div className="feed-stream">
            {posts.map(post => {
                const isCommentsOpen = expandedPostId === post.id;
                const isHeartPopping = poppingHeartId === post.id;

                return (
                    <div key={post.id} className="post-card">
                        <div className="post-header">
                            <div className="avatar">🐾</div>
                            <span className="username">@{post.username}</span>
                        </div>

                        <div className="post-image-wrapper" onDoubleClick={() => handleLike(post)}>
                            <img
                                src={`/images/${post.image}`}
                                alt={post.type ?? "Social post"} 
                                className="feed-image"
                            />

                            {isHeartPopping && (
                                <div className="heart-animation">❤️</div>
                            )}
                        </div>

                        <div className="feed-actions">
                            <button className="action-btn" onClick={() => handleLike(post)}>
                                ❤️ <span className="btn-text">Like</span>
                            </button>
                            
                            <button 
                                className="action-btn" 
                                onClick={() => {
                                    const isOpening = !isCommentsOpen;
                                    setExpandedPostId(isOpening ? post.id : null);
                                    if (isOpening) {
                                        onInteract(post, "view");
                                    }
                                }}
                            >
                                💬 <span className="btn-text">Comment</span>
                            </button>

                            <button className="action-btn" onClick={() => onInteract(post, "share")}>
                                🔗 <span className="btn-text">Share</span>
                            </button>
                        </div>

                        <div className="post-info">
                            <span className="tag-label">#{post.type}</span>
                            <span className="tag-label">#{post.emotion}</span>
                        </div>

                        {isCommentsOpen && (
                            <div className="inline-comment-section">
                                <div className="inline-comments-list">
                                    {(commentsByPost[post.id] ?? []).map((comment, index) => (
                                        <p key={index} className="inline-comment">
                                            <strong>@anonymous:</strong> {comment}
                                        </p>
                                    ))}
                                </div>
                                <div className="inline-comment-input-row">
                                    <input
                                        type="text"
                                        placeholder="Write a comment..."
                                        value={commentInput}
                                        onChange={(e) => setCommentInput(e.target.value)}
                                        onKeyDown={(e) => e.key === "Enter" && handleCommentSubmit(post)}
                                    />
                                    <button onClick={() => handleCommentSubmit(post)}>Post</button>
                                </div>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}


