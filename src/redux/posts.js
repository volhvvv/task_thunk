const initialState = {
    items: [],
};

export default function postsReducer(state = initialState, action) {
    switch (action.type) {
        case "posts/set":
            return { items: action.payload };

        case "posts/add":
            return { items: [...state.items, action.payload] };

        case "posts/remove":
            return {
                items: state.items.filter((p) => p.id !== action.payload),
            };

        default:
            return state;
    }
};


export const fetchPosts = () => async (dispatch) => {
    const data = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
    ).then((r) => r.json());

    dispatch({ type: "posts/set", payload: data });
};

export const createPost = (post) => async (dispatch) => {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
        method: "POST",
        body: JSON.stringify(post),
        headers: { "Content-Type": "application/json" },
    });

    dispatch({ type: "posts/add", payload: await res.json() });
    dispatch(fetchPosts());
};


export const deletePost = (id) => async (dispatch) => {
    await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
        method: "DELETE",
    });

    dispatch({ type: "posts/remove", payload: id });
};


export const fetchPostsByPage = (page) => async (dispatch) => {
    const data = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=5`
    ).then((r) => r.json());

    dispatch({ type: "posts/set", payload: data });
};
