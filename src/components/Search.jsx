import { useDispatch } from "react-redux";
import { searchUsersDebounced } from "../redux/users";

export default function Search() {
    const dispatch = useDispatch();

    const onChange = (e) => {
        dispatch(searchUsersDebounced(e.target.value));
    };

    return (
        <div>
            <h3>Search users (debounce 500ms)</h3>
            <input onChange={onChange} placeholder="Type name..." />
        </div>
    );
}
