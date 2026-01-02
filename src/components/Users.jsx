import { useDispatch, useSelector } from "react-redux";
import {
    fetchUsers,
    fetchUserAndPosts,
    fetchUsersAndPosts,
    fetchUsersWithErrorReset,
} from "../redux/users";

export default function Users() {
    const dispatch = useDispatch();
    const { items, loading, error } = useSelector(
        (state) => state.users
    );

    return (
        <div>
            <h2>Users</h2>

            <button onClick={() => dispatch(fetchUsers())}>
                Load users
            </button>

            <button onClick={() => dispatch(fetchUsersAndPosts())}>
                Load users + posts (parallel)
            </button>

            <button onClick={() => dispatch(fetchUserAndPosts(1))}>
                Load user 1 + posts (sequence)
            </button>

            <button onClick={() => dispatch(fetchUsersWithErrorReset())}>
                Error + auto clear
            </button>

            {loading && <p>Loading...</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}

            <ul>
                {items.map((u) => (
                    <li key={u.id}>{u.name}</li>
                ))}
            </ul>
        </div>
    );
}
