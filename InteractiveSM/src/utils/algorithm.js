export function scorePost(post, userProfile){
    
    let score = 0;

    if(userProfile[post.category] !== undefined){
        score += userProfile[post.category] * 1;
    }

    if(userProfile[post.type] !== undefined){
        score += userProfile[post.type] * 4;
    }

    if (userProfile[post.emotion] !== undefined){
        score += userProfile[post.emotion] *3;
    }

    return score;
}