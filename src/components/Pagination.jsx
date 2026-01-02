import { useDispatch } from "react-redux";
import { fetchPostsByPage } from "../redux/posts";

export default function Pagination() {
  const dispatch = useDispatch();

  return (
    <div>
      <h3>Pagination</h3>

      <button onClick={() => dispatch(fetchPostsByPage(1))}>
        Page 1
      </button>

      <button onClick={() => dispatch(fetchPostsByPage(2))}>
        Page 2
      </button>

      <button onClick={() => dispatch(fetchPostsByPage(3))}>
        Page 3
      </button>
    </div>
  );
}
