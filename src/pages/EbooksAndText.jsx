import { useState } from 'react';
import { TopBar, CollectionGrid, CollectionSearch, SortButton, TileGrid, FAQ, AuthForm, DonationForm, DemoForm, SearchInput } from '../components/Shared';
const items = [{"id": 1, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 2, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 3, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 4, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 5, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 6, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 7, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 8, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 9, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 10, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 11, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 12, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}];
export default function EbooksAndText(){
 const [query,setQuery]=useState(''); const [sorted,setSorted]=useState(false);
 return (<main className={"container ebooksandtext-page"}>

<TopBar prefix={"et"} />

<section className={"grid grid-cols-12 items-center ebooksandtext-intro"}>
<div className={"col-span-12 md:col-span-4 text-center"}>
<img src={"https://images.unsplash.com/photo-1609895720459-394a6a8c99ed?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"} alt={"eBooks and Text"} className={"ebooksandtext-image"} />
</div>
<div className={"col-span-12 md:col-span-8"}>
<h1 className={"ebooksandtext-title"}>eBooks and Text</h1>
<p className={"ebooksandtext-description"}>
                The Internet Archive offers over 20,000,000
                freely downloadable books and texts.
                There is also a collection of 2.3 million modern
                eBooks that may be borrowed by anyone with
                a free archive.org account.
            </p>
</div>
</section>

<nav className={"ebooksandtext-navigation"} aria-label={"eBooks and Text sections"}>
<a href={"#collection"} className={"active"}>Collection</a>
<a href={"#/forum"}>Forum</a>
<a href={"#/about"}>About</a>
</nav>

<section id={"collection"} className={"ebooksandtext-collection"}>
<div className={"grid grid-cols-12 items-center gap-3"}>
<div className={"col-span-12 md:col-span-2"}>
<h2 className={"ebooksandtext-count"}>25,422,626</h2>
<p className={"ebooksandtext-results-label"}>Results</p>
</div>
<div className={"col-span-10 md:col-span-9"}>
<CollectionSearch query={query} setQuery={setQuery} className={"ebooksandtext-collection-search"} />
</div>
<div className={"col-span-2 md:col-span-1 text-right"}>
<SortButton sorted={sorted} setSorted={setSorted} className={"ebooksandtext-filter"} />
</div>
</div>

<CollectionGrid items={items} query={query} sorted={sorted} />
</section>
</main>);
}
