import Auth from "./components/Auth";
import Users from "./components/Users";
import Search from "./components/Search";
import Posts from "./components/Posts";
import Pagination from "./components/Pagination";
import Profile from "./components/Profile";

export default function App() {
  return (
    <>
      <Auth />
      <Users />
      <Search />
      <Posts />
      <Pagination />
      <Profile />
    </>
  );
}
