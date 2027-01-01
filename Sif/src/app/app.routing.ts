import { Routes } from "@angular/router";

import { AuthGuard } from "./core/guard";

export const routes: Routes = [
  { path: "", redirectTo: "blog", pathMatch: "full" },
  {
    path: "",
    loadComponent: () =>
      import("@app/modules/public/public.component").then(
        (m) => m.PublicComponent,
      ),
    children: [
      {
        path: "blog",
        loadComponent: () =>
          import("@app/modules/public/blog/blog.component").then(
            (m) => m.BlogComponent,
          ),
      },
      {
        path: "blog/:title",
        loadComponent: () =>
          import("@app/modules/public/article/article.component").then(
            (m) => m.ArticleComponent,
          ),
      },
      {
        path: "page/:title",
        loadComponent: () =>
          import("@app/modules/public/page/page.component").then(
            (m) => m.PageComponent,
          ),
      },
      {
        path: "category/:category",
        loadComponent: () =>
          import("@app/modules/public/category/category.component").then(
            (m) => m.CategoryComponent,
          ),
      },
      {
        path: "tag/:tag",
        loadComponent: () =>
          import("@app/modules/public/tag/tag.component").then(
            (m) => m.TagComponent,
          ),
      },
      {
        path: "search",
        loadComponent: () =>
          import("@app/modules/public/search/search.component").then(
            (m) => m.SearchComponent,
          ),
      },
    ],
  },
  {
    path: "dashboard",
    loadComponent: () =>
      import("@app/modules/dashboard/dashboard.component").then(
        (m) => m.DashboardComponent,
      ),
    canActivate: [AuthGuard],
    data: { roles: ["author", "admin"] },
    children: [
      { path: "", redirectTo: "overview", pathMatch: "full" },
      {
        path: "overview",
        loadComponent: () =>
          import("@app/modules/dashboard/dashboard-overview/dashboard-overview.component").then(
            (m) => m.DashboardOverviewComponent,
          ),
      },
      {
        path: "comments",
        children: [
          {
            path: "",
            loadComponent: () =>
              import("@app/modules/dashboard/dashboard-comments/dashboard-comments-list/dashboard-comments-list.component").then(
                (m) => m.DashboardCommentsListComponent,
              ),
          },
          {
            path: "edit/:id",
            loadComponent: () =>
              import("@app/modules/dashboard/dashboard-comments/dashboard-comment-editor/dashboard-comment-editor.component").then(
                (m) => m.DashboardCommentEditorComponent,
              ),
          },
        ],
      },
      {
        path: "settings",
        loadComponent: () =>
          import("@app/modules/dashboard/dashboard-blog-settings/dashboard-blog-settings.component").then(
            (m) => m.DashboardBlogSettingsComponent,
          ),
      },
      {
        path: "navmenu",
        loadComponent: () =>
          import("@app/modules/dashboard/dashboard-navmenu-editor/dashboard-navmenu-editor.component").then(
            (m) => m.DashboardNavmenuEditorComponent,
          ),
      },
      {
        path: "pages",
        children: [
          {
            path: "",
            loadComponent: () =>
              import("@app/modules/dashboard/dashboard-pages/dashboard-pages-list/dashboard-pages-list.component").then(
                (m) => m.DashboardPagesListComponent,
              ),
          },
          {
            path: "edit",
            loadComponent: () =>
              import("@app/modules/dashboard/dashboard-pages/dashboard-pages-editor/dashboard-pages-editor.component").then(
                (m) => m.DashboardPagesEditorComponent,
              ),
          },
          {
            path: "edit/:title",
            loadComponent: () =>
              import("@app/modules/dashboard/dashboard-pages/dashboard-pages-editor/dashboard-pages-editor.component").then(
                (m) => m.DashboardPagesEditorComponent,
              ),
          },
        ],
      },
      {
        path: "posts",
        children: [
          {
            path: "",
            loadComponent: () =>
              import("@app/modules/dashboard/dashboard-posts/dashboard-post-list/dashboard-post-list.component").then(
                (m) => m.DashboardPostListComponent,
              ),
          },
          {
            path: "edit",
            loadComponent: () =>
              import("@app/modules/dashboard/dashboard-posts/dashboard-post-editor/dashboard-post-editor.component").then(
                (m) => m.DashboardPostEditorComponent,
              ),
          },
          {
            path: "edit/:title",
            loadComponent: () =>
              import("@app/modules/dashboard/dashboard-posts/dashboard-post-editor/dashboard-post-editor.component").then(
                (m) => m.DashboardPostEditorComponent,
              ),
          },
          {
            path: "tags",
            loadComponent: () =>
              import("@app/modules/dashboard/dashboard-posts/dashboard-post-tag-editor/dashboard-post-tag-editor.component").then(
                (m) => m.DashboardPostTagEditorComponent,
              ),
          },
          {
            path: "categories",
            loadComponent: () =>
              import("@app/modules/dashboard/dashboard-posts/dashboard-post-category-editor/dashboard-post-category-editor.component").then(
                (m) => m.DashboardPostCategoryEditorComponent,
              ),
          },
        ],
      },
    ],
  },
  { path: "**", redirectTo: "blog" },
];
