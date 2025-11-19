
# Web Development Final Project - **ArtHub**

Submitted by: **Sabina Ruzieva**

This web app: **ArtHub is a community forum for artists and learners to share, discuss, and interact with creative posts. Users can create posts with text, images, and flags, browse a feed of posts, upvote and comment to build threaded discussions. The app supports both light and dark themes, pseudo-authentication for editing/deleting, and filtering/sorting to make exploration intuitive.**

Time spent: **~20 hours spent in total**

---

## Required Features

The following **required** functionality is completed:

- [x] **Web app includes a create form that allows the user to create posts**
  - Form requires users to add a post title
  - Forms have the *option* for users to add: 
    - additional textual content
    - an image added as an external image URL
- [x] **Web app includes a home feed displaying previously created posts**
  - Home feed displays previously created posts
  - By default, each post shows:
    - creation time
    - title 
    - upvotes count
  - Clicking on a post directs the user to a new page for the selected post
- [x] **Users can view posts in different ways**
  - Users can sort posts by:
    - creation time
    - upvotes count
  - Users can search for posts by title
- [x] **Users can interact with each post in different ways**
  - Each post has its own page showing:
    - content
    - image
    - comments
  - Users can leave comments underneath a post
  - Each post includes an upvote button
    - Each click increases the post's upvotes count by one
    - Users can upvote any post any number of times
- [x] **A post that a user previously created can be edited or deleted from its post page**
  - After creating a post, users can edit it
  - A previously created post can be deleted from its post page

---

## Optional Features Implemented

- [x] **Pseudo-authentication**
  - Users can edit/delete posts or delete comments by entering the secret key set during post creation
- [x] **Repost functionality**
  - Users can repost a previous post by referencing its post ID
- [x] **Interface customization**
  - Users can toggle between light and dark themes
  - Option to show/hide extra content and images in the home feed
- [x] **Post characteristics**
  - Users can set flags such as "Question," "Opinion," "Resource," or "Showcase"
  - Posts can be filtered by flags on the home feed


---

## GIF Walkthrough

Here’s a walkthrough of implemented user stories:

<img src='./src/assets/Final_art-hub.gif' title='GIF Walkthrough' width='' alt='GIF Walkthrough' />

GIF created with LICECap

---

## Notes

Challenges encountered:
- Designing CSS that looks good in both light and dark modes (contrast issues with artwork visibility).
- Implementing pseudo-authentication securely while keeping it simple for users.
- Managing state for filters, search, and sorting in the home feed.
- Styling forms and controls so they remain accessible and visually appealing across themes.

---

## License

    Copyright 2025 Sabina Ruzieva

    Licensed under the Apache License, Version 2.0 (the "License");
    you may not use this file except in compliance with the License.
    You may obtain a copy of the License at

        http://www.apache.org/licenses/LICENSE-2.0

    Unless required by applicable law or agreed to in writing, software
    distributed under the License is distributed on an "AS IS" BASIS,
    WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
    See the License for the specific language governing permissions and
    limitations under the License.

---
