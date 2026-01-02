import { useDispatch, useSelector } from "react-redux";
import { updateProfile } from "../redux/profile";

export default function Profile() {
    const dispatch = useDispatch();
    const { loading, data, error } = useSelector(
        (state) => state.profile
    );

    return (
        <div>
            <h2>Profile</h2>

            <button
                onClick={() =>
                    dispatch(updateProfile({ name: "Updated name" }))
                }
            >
                Update profile
            </button>

            {loading && <p>Updating...</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}
            {data && <p>Updated name: {data.name}</p>}
        </div>
    );
}
