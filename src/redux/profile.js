const initialState = {
  data: null,
  loading: false,
  error: null,
};

export default function profileReducer(state = initialState, action) {
  switch (action.type) {
    case "profile/loading":
      return { ...state, loading: true };

    case "profile/success":
      return { loading: false, data: action.payload, error: null };

    case "profile/error":
      return { loading: false, data: null, error: action.payload };

    default:
      return state;
  }
};

export const updateProfile = (profile) => (dispatch) => {
  dispatch({ type: "profile/loading" });

  setTimeout(async () => {
    try {
      const res = await fetch(
        "https://jsonplaceholder.typicode.com/users/1",
        {
          method: "PUT",
          body: JSON.stringify(profile),
          headers: { "Content-Type": "application/json" },
        }
      );

      dispatch({ type: "profile/success", payload: await res.json() });
    } catch (e) {
      dispatch({ type: "profile/error", payload: e.message });
    }
  }, 1000);
};
