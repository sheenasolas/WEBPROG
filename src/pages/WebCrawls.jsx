import { useState } from 'react';
import { TopBar, CollectionGrid, CollectionSearch, SortButton, TileGrid, FAQ, AuthForm, DonationForm, DemoForm, SearchInput } from '../components/Shared';
const items = [{"id": 1, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 2, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 3, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 4, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 5, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 6, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 7, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 8, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 9, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 10, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 11, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 12, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}];
export default function WebCrawls(){
 const [query,setQuery]=useState(''); const [sorted,setSorted]=useState(false);
 return (<main className={"container webcrawls-page"}>

<TopBar prefix={"wc"} />

<section className={"grid grid-cols-12 items-center webcrawls-intro"}>
<div className={"col-span-12 md:col-span-4 text-center"}>
<img src={"https://plus.unsplash.com/premium_photo-1661878265739-da90bc1af051?q=80&w=1086&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"} alt={"Web hosting and internet technology illustration"} className={"webcrawls-image"} />
</div>
<div className={"col-span-12 md:col-span-8"}>
<h1 className={"webcrawls-title"}>Web Crawls</h1>
<p className={"webcrawls-description"}>
                The Web Archive of the Internet Archive started in late 1996,
                is made available through the Wayback Machine, and some
                collections are available in bulk to researchers. Many pages
                are archived by the Internet Archive for other contributors
                including partners of Archive-IT, and Save Page Now users.
                Other captures are donated to the Internet Archive by other
                partners such as Alexa Internet.
            </p>
</div>
</section>

<nav className={"webcrawls-navigation"} aria-label={"Web Crawls sections"}>
<a href={"#collection"} className={"active"}>Collection</a>
<a href={"#/forum"}>Forum</a>
<a href={"#/about"}>About</a>
</nav>

<section id={"collection"} className={"webcrawls-collection"}>
<div className={"grid grid-cols-12 items-center gap-3"}>

<div className={"col-span-12 md:col-span-2"}>
<h2 className={"webcrawls-count"}>25,422,626</h2>
<p className={"webcrawls-results-label"}>Results</p>
</div>

<div className={"col-span-10 md:col-span-9"}>
<CollectionSearch query={query} setQuery={setQuery} className={"webcrawls-collection-search"} />
</div>

<div className={"col-span-2 md:col-span-1 text-right"}>
<SortButton sorted={sorted} setSorted={setSorted} className={"webcrawls-filter"} />
</div>
</div>


<CollectionGrid items={items} query={query} sorted={sorted} />
</section>
</main>);
}
