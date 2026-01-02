const initialState = {
  isAuth: false,
};

export default function authReducer(state = initialState, action) {
  switch (action.type) {
    case "auth/login":
      return { isAuth: true };
    case "auth/logout":
      return { isAuth: false };
    default:
      return state;
  }
}


export const fetchIfAuth = () => async (dispatch, getState) => {
  if (!getState().auth.isAuth) return;

  const data = await fetch(
    "https://jsonplaceholder.typicode.com/posts/1"
  ).then((r) => r.json());

  console.log("AUTH DATA:", data);
};


export const loginAndLoadProfile = () => (dispatch) => {
  dispatch({ type: "auth/login" });
  dispatch(loadProfile());
};

const loadProfile = () => async (dispatch) => {
  const data = await fetch(
    "https://jsonplaceholder.typicode.com/users/1"
  ).then((r) => r.json());

  dispatch({ type: "profile/success", payload: data });
};
