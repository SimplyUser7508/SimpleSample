import AlbumPhotosPage from "@pages/Albums/AlbumPhotosPage";
import PostDetailsPage from "@pages/Posts/PostDetailsPage/PostDetailsPage";
import UserAlbumsPage from "@pages/Users/UserAlbumsPage";
import UserPostsPage from "@pages/Users/UserPostsPage";
import UserTodosPage from "@pages/Users/UserTodosPage";
import PostsPage from "@pages/Posts/PostsPage/PostsPage";
import { Navigate, Outlet } from "react-router-dom";
import MainLayout from "@shared/layouts/MainLayout";
import Header from "@widgets/LayoutHeader/Header";
import Footer from "@widgets/LayoutFooter/Footer";
import UserPage from "@pages/Users/UserPage";

export const routes = [
  {
    path: "/",
    element: <MainLayout header={<Header />} footer={<Footer />}><Outlet /></MainLayout>,
    children: [
      { path: "/", element: <Navigate to="/posts" replace />},
      {
        path: "/posts",
        element: <PostsPage />, 
      },
      {
        path: "/posts/:postId",
        element: <PostDetailsPage />,
      },
      {
        path: "/users/:id",
        element: <UserPage/>,
        children: [
          {
            path: "albums", element: <Outlet />,
            children: [
              { path: "", element: <UserAlbumsPage /> },
              { path: ":albumId/photos", element: <AlbumPhotosPage /> }
            ]
          },
          { path: "todos", element: <UserTodosPage /> },
          {
            path: "posts",
            element: <Outlet />,
            children: [
              { path: "", element: <UserPostsPage /> },
              { path: ":postId", element: <PostDetailsPage /> }
            ]
          },
        ]
      },
    ]
  },
  { path: "*", element: <h1>Content not found</h1> },
];
