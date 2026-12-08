import { useState } from 'react';
import { TopBar, CollectionGrid, CollectionSearch, SortButton, TileGrid, FAQ, AuthForm, DonationForm, DemoForm, SearchInput } from '../components/Shared';
const items = [];
export default function Events(){
 const [query,setQuery]=useState(''); const [sorted,setSorted]=useState(false);
 return (<main className={"container webcrawls-page"}>

<TopBar prefix={"wc"} />
<section className={"events-page"}>
<div className={"events-overlay-text"}>
<p>Events</p>
</div>
<section className={"event-container"}>
<article className={"article-card"}>

<div className={"event-date"}>
<span>OCT</span>
<h2>8</h2>
</div>

<div className={"article-body"}>
<p className={"event-time"}>October 8 @ 6:00 pm - 8:00 pm</p>
<h2>Money in San Francisco politics: Who's spending big on the election? Hosted by the League of Women Voters and San Francisco Public Press</h2>
<p className={"event-location"}>
                Internet Archive 300 Funston Avenue, San Francisco, CA, United States
            </p>
<p className={"event-description"}>
                The Internet Archive is happy to host the upcoming discussion exploring the role of large campaign donors in our political process. Click here to RSVP for this free event.
            </p>
</div>

<div className={"event-image"}>
<img src={"https://blog.archive.org/wp-content/uploads/2026/08/2026-10-08-LWVSF-SFPP-money-in-politics-event-2160x2160-1-2048x2048.jpg"} alt={"Event Poster"} />
</div>
</article>

<article className={"article-card"}>
<div className={"event-date"}>
<span>OCT</span>
<h2>15</h2>
</div>
<div className={"article-body"}>
<p className={"event-time"}>October 15 @ 7:00 pm - 9:00 pm</p>
<h2>Book Talk: LD: Heavy Water with Neal Stephenson (IN-PERSON)</h2>
<p className={"event-location"}>Internet Archive 300 Funston Avenue, San Francisco, CA, United States</p>
<p className={"event-description"}>Join us on Thursday, October 15th at 7pm as we bring Neal Stephenson back to San Francisco for D: Heavy Water at The Internet Archive. Tickets are required for this […] 
                <br /> $20</p>
</div>
<div className={"event-image"}>
<img src={"https://blog.archive.org/wp-content/uploads/2026/07/Neil-Stephenson-D-Heavy-Water-Book-Talk.jpg"} alt={"Event 2"} />
</div>
</article>

<article className={"article-card"}>
<div className={"event-date"}>
<span>OCT</span>
<h2>20</h2>
</div>
<div className={"article-body"}>
<p className={"event-time"}>October 20 @ 6:00 pm - 8:00 pm</p>
<h2>Doors Open 2026: Go Behind-the-Scenes at the Physical Archive</h2>
<p className={"event-location"}>Physical Archive 2512 Florida Avenue, Richmond, CA, United States</p>
<p className={"event-description"}>Please join us October 20th from 6-8pm as we take a peek behind the doors of the Physical Archive in Richmond, California. REGISTER NOW! The Internet Archive is excited to […] 
                <br />$10</p>
</div>
<div className={"event-image"}>
<img src={"https://blog.archive.org/wp-content/uploads/2024/08/Doors-Open-2024.jpeg"} alt={"Event 3"} />
</div>
</article>
</section>
</section>
</main>);
}
