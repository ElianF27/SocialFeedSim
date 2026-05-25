import { useState, useEffect } from "react";
import postsData from "../data/labels_posts.json";
import PostFeed from "../components/PostFeed";
import {scorePost} from "../utils/algorithm.js";
import "../styles/feed.css";
import "../styles/postfeed.css";
import Navigationbar from "./Navigationbar";
import Profile from "./Profile";


export default function Feed(){

    const [currentPage, setCurrentPage] = useState("home");

    const [userProfile, setUserProfile] = useState({
        likes: 0,
        comments: 0,
        shares: 0,
    });

    function shuffleArray(array) {
        const shuffled = [...array];
        
        for (let i = shuffled.length - 1; i > 0; i--) {
            
            const j = Math.floor(Math.random() * (i + 1));

            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }

        return shuffled;
    }

        const [baseShuffledPosts] = useState(() => shuffleArray(postsData))

        const [feed, setFeed] = useState(baseShuffledPosts);

        const [selectedPost, setSelectedPost] = useState(null);
        const [visibleCount, setVisibleCount] = useState(9);
        const [hasInteracted, setHasInteracted] = useState(false);
    

    //This will update feed ranking when user profile changes
    useEffect(() =>{

        if (!hasInteracted) return;

        //This keeps the first 9 posts completely random so the algorithm can gather data.
        const lockedFirstNine = baseShuffledPosts.slice(0,9);

        //This ranks the rest of the posts based on users data
        const remainingPosts = baseShuffledPosts.slice(9)
            .map(post =>({
                ...post,
                //this function evaluates the post against the user's current points
                score: scorePost(post, userProfile)
            }))
            //sorts the posts so the highest score appears first
            .sort((a, b) => b.score -a.score);

        setFeed([...lockedFirstNine, ...remainingPosts]);
    
    }, [userProfile, hasInteracted, baseShuffledPosts]);

    useEffect(() => {
        function handleScroll(){

            const bottom = window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 100;

            if (bottom) {
                setVisibleCount(prev => prev + 9);
            }
        }

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    //User Interactions
    function handleInteraction(post, type){
        setHasInteracted(true);
        let boost = 0;

        if (type === "like") boost = 8;
        if (type === "comment") boost = 20;
        if (type === "share") boost = 14;
        if (type === "view") boost = 2;
        

        setUserProfile(prev => ({
            ...prev,

            likes: prev.likes + (type === "like" ? 1 : 0),
            comments: prev.comments + (type === "comment" ? 1 : 0),
            shares: prev.shares + (type === "share" ? 1 : 0),
            
            
            [post.category]: (prev[post.category] ?? 0) + boost,
            [post.type]: (prev[post.type] ?? 0) + boost,
            [post.emotion]: (prev[post.emotion] ?? 0) + boost
        }));
    }
    
    useEffect(() =>{
        if (selectedPost){
            setUserProfile(prev =>({
                ...prev,
                [selectedPost.category]: (prev[selectedPost.category] ?? 0) + 2,
                [selectedPost.type]: (prev[selectedPost.type] ?? 0) + 2,
                [selectedPost.emotion]: (prev[selectedPost.emotion] ?? 0) + 2    
            }));
        }
    },[selectedPost]);

    return (
        <div>
            <h2 className="logo"> FaceGramX </h2>

            {currentPage === "home" ? (

                <PostFeed
                    posts={feed.slice(0, visibleCount)}
                    onInteract={handleInteraction}
                />
        
            ) : (
                <Profile stats={userProfile} />
            )}

            <Navigationbar currentPage={currentPage} setCurrentPage={setCurrentPage}/>
        </div>
    );
}