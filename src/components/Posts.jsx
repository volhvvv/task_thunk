import { useDispatch, useSelector } from "react-redux";
import { fetchPosts, deletePost } from "../redux/posts";

export default function Posts() {
    const dispatch = useDispatch();
    const posts = useSelector((state) => state.posts.items);

    return (
        <div>
            <h2>Posts</h2>

            <button onClick={() => dispatch(fetchPosts())}>
                Load posts
            </button>

            <ul>
                {posts.map((p) => (
                    <li key={p.id}>
                        {p.title}
                        <button onClick={() => dispatch(deletePost(p.id))}>
                           No
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
