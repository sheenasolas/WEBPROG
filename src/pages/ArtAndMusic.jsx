import { useState } from 'react';
import { TopBar, CollectionGrid, CollectionSearch, SortButton, TileGrid, FAQ, AuthForm, DonationForm, DemoForm, SearchInput } from '../components/Shared';
const items = [{"id": 1, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 2, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 3, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 4, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 5, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 6, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 7, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 8, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 9, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 10, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 11, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 12, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}];
export default function ArtAndMusic(){
 const [query,setQuery]=useState(''); const [sorted,setSorted]=useState(false);
 return (<main className={"container artmusic-page"}>

<TopBar prefix={"am"} />

<section className={"grid grid-cols-12 items-center artmusic-intro"}>
<div className={"col-span-12 md:col-span-4 text-center"}>
<img src={"https://images.unsplash.com/photo-1507838153414-b4b713384a76?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3Dg"} alt={"Arts and Music"} className={"artmusic-image"} />
</div>
<div className={"col-span-12 md:col-span-8"}>
<h1 className={"artmusic-title"}>Arts & Music</h1>
<p className={"artmusic-description"}>
                    This library of arts and music videos features This or That (a burlesque game show), 
                    the Coffee House TV arts program, punk bands from Punkcast and live performances from Groove TV. Many of these movies are available for free download.
                </p>
</div>
</section>

<nav className={"artmusic-navigation"} aria-label={"Arts and Music sections"}>
<a href={"#collection"} className={"active"}>Collection</a>
<a href={"#/forum"}>Forum</a>
<a href={"#/about"}>About</a>
</nav>

<section id={"collection"} className={"artmusic-collection"}>
<div className={"grid grid-cols-12 items-center gap-3"}>
<div className={"col-span-12 md:col-span-2"}>
<h2 className={"ebooksandtext-count"}>25,422,626</h2>
<p className={"ebooksandtext-results-label"}>Results</p>
</div>
<div className={"col-span-10 md:col-span-9"}>
<CollectionSearch query={query} setQuery={setQuery} className={"artmusic-collection-search"} />
</div>
<div className={"col-span-2 md:col-span-1 text-right"}>
<SortButton sorted={sorted} setSorted={setSorted} className={"artmusic-filter"} />
</div>
</div>

<CollectionGrid items={items} query={query} sorted={sorted} />
</section>
</main>);
}
