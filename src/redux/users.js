const initialState = {
    items: [],
    loading: false,
    error: null,
};

let searchTimer = null;

export default function usersReducer(state = initialState, action) {
    switch (action.type) {
        case "users/request":
            return { ...state, loading: true, error: null };

        case "users/success":
            return { ...state, loading: false, items: action.payload };

        case "users/error":
            return { ...state, loading: false, error: action.payload };

        case "users/clearError":
            return { ...state, error: null };

        default:
            return state;
    }
}

export const fetchUsers = () => async (dispatch) => {
    dispatch({ type: "users/request" });
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error("Fetch users error");
        dispatch({ type: "users/success", payload: await res.json() });
    } catch (e) {
        dispatch({ type: "users/error", payload: e.message });
    }
};


export const fetchUserAndPosts = (id) => async (dispatch) => {
    dispatch({ type: "users/request" });

    const user = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
    ).then((r) => r.json());

    const posts = await fetch(
        `https://jsonplaceholder.typicode.com/posts?userId=${id}`
    ).then((r) => r.json());

    dispatch({ type: "users/success", payload: [user] });
    dispatch({ type: "posts/set", payload: posts });
};

export const fetchUsersAndPosts = () => async (dispatch) => {
    dispatch({ type: "users/request" });

    const [users, posts] = await Promise.all([
        fetch("https://jsonplaceholder.typicode.com/users").then((r) => r.json()),
        fetch("https://jsonplaceholder.typicode.com/posts").then((r) => r.json()),
    ]);

    dispatch({ type: "users/success", payload: users });
    dispatch({ type: "posts/set", payload: posts });
};


export const fetchUsersWithErrorReset = () => async (dispatch) => {
    try {
        throw new Error("API error");
    } catch (e) {
        dispatch({ type: "users/error", payload: e.message });
        setTimeout(() => dispatch({ type: "users/clearError" }), 3000);
    }
};


export const searchUsersDebounced = (query) => (dispatch) => {
    if (searchTimer) clearTimeout(searchTimer);

    searchTimer = setTimeout(async () => {
        const data = await fetch(
            `https://jsonplaceholder.typicode.com/users?name_like=${query}`
        ).then((r) => r.json());

        dispatch({ type: "users/success", payload: data });
    }, 500);
};
