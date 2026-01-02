import { useDispatch } from "react-redux";
import { createPost } from "../redux/posts";

export default function CreatePost() {
    const dispatch = useDispatch();

    const addPost = () => {
        dispatch(
            createPost({
                title: "New post",
                body: "Post body",
                userId: 1,
            })
        );
    };

    return <button onClick={addPost}>Add post</button>;
}
