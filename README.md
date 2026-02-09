# WEB103 Prework - *The Comedianverse*

Submitted by: **Tasneem Shabana**

About this web app: **The Comedianverse is a specialized gallery designed to showcase top-tier comedy creators. Built with React and Supabase, it provides an immersive "Comedy Club" stage aesthetic where users can curate, view, and manage a list of performers with full CRUD functionality.**

Time spent: **6** hours

## Required Features

The following **required** functionality is completed:

- [x] **A logical component structure in React is used to create the frontend of the app**
- [x] **At least five content creators are displayed on the homepage of the app**
- [x] **Each content creator item includes their name, a link to their channel/page, and a short description of their content**
- [x] **API calls use the async/await design pattern via Axios or fetch()**
- [x] **Clicking on a content creator item takes the user to their details page, which includes their name, url, and description**
- [x] **Each content creator has their own unique URL**
- [x] **The user can edit a content creator to change their name, url, or description**
- [x] **The user can delete a content creator**
- [x] **The user can add a new content creator by entering a name, url, or description and then it is displayed on the homepage**

The following **optional** features are implemented:

- [x] **Picocss is used to style HTML elements**
- [x] **The content creator items are displayed in a creative format, like cards instead of a list**
- [x] **An image of each content creator is shown on their content creator card**

The following **additional** features are implemented:

* [x] **Thematic Club Aesthetic**: Implemented a custom brick-wall background with a microphone spotlight to provide a high-end, relevant theme for the content.
* [x] **Back to Top Component**: Integrated a floating action button that appears upon scroll to enhance navigation for large comedian lists.
* [x] **UX Priority Buttons**: Styled the "Update" (Gold) and "Delete" (Red Outline) buttons with distinct visual weights to prevent accidental deletions and highlight primary actions.
* [x] **Enhanced Interactivity**: Added interactive card states, including glowing gold borders and subtle scaling effects when a user hovers over a creator.

## Video Walkthrough

Here's a walkthrough of implemented required features:

![Video Walkthrough](./assets/walkthrough.gif)

GIF created with **[I used my built-in video screen recorder then compressed it and converted to gif online]**

## Notes

A significant challenge was overriding the default PicoCSS behaviors to allow for a complex, fixed background image while keeping all card components transparent enough to show the 'stage' behind them. I also focused on the Flexbox alignment of the edit-page buttons to ensure they maintained professional symmetry regardless of screen size.

## License

Copyright [2026] [Tasneem Shabana]

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at

> http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.