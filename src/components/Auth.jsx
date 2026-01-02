import { useDispatch, useSelector } from "react-redux";
import { fetchIfAuth, loginAndLoadProfile } from "../redux/auth";

export default function Auth() {
    const dispatch = useDispatch();
    const isAuth = useSelector((state) => state.auth.isAuth);

    return (
        <div>
            <h3>Auth: {isAuth ? "LOGGED IN" : "LOGGED OUT"}</h3>

            <button onClick={() => dispatch(loginAndLoadProfile())}>
                Login
            </button>

            <button onClick={() => dispatch({ type: "auth/logout" })}>
                Logout
            </button>

            <button onClick={() => dispatch(fetchIfAuth())}>
                Fetch if auth
            </button>
        </div>
    );
}
