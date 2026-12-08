import { useState } from 'react';
import { TopBar, CollectionGrid, CollectionSearch, SortButton, TileGrid, FAQ, AuthForm, DonationForm, DemoForm, SearchInput } from '../components/Shared';
const items = [{"id": 1, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 2, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 3, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 4, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 5, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 6, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 7, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 8, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 9, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 10, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 11, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 12, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}];
export default function MagazineRack(){
 const [query,setQuery]=useState(''); const [sorted,setSorted]=useState(false);
 return (<main className={"container magazinerack-page"}>

<TopBar prefix={"mr"} />

<section className={"grid grid-cols-12 items-center magazinerack-intro"}>
<div className={"col-span-12 md:col-span-4 text-center"}>
<img src={"https://images.unsplash.com/photo-1724961223462-879f7b5006c4?q=80&w=1175&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"} alt={"The Magazine Rack"} className={"magazinerack-image"} />
</div>
<div className={"col-span-12 md:col-span-8"}>
<h1 className={"magazinerack-title"}>The Magazine Rack</h1>
<p className={"magazinerack-description"}>
                    The Magazine Rack is a collection of digitized magazines and monthly publications.
                </p>
</div>
</section>

<nav className={"magazinerack-navigation"} aria-label={"The Magazine Rack sections"}>
<a href={"#collection"} className={"active"}>Collection</a>
<a href={"#/forum"}>Forum</a>
<a href={"#/about"}>About</a>
</nav>

<section id={"collection"} className={"magazinerack-collection"}>
<div className={"grid grid-cols-12 items-center gap-3"}>
<div className={"col-span-12 md:col-span-2"}>
<h2 className={"magazinerack-count"}>Explore</h2>
<p className={"magazinerack-results-label"}>Collections</p>
</div>
<div className={"col-span-10 md:col-span-9"}>
<CollectionSearch query={query} setQuery={setQuery} className={"magazinerack-collection-search"} />
</div>
<div className={"col-span-2 md:col-span-1 text-right"}>
<SortButton sorted={sorted} setSorted={setSorted} className={"magazinerack-filter"} />
</div>
</div>

<CollectionGrid items={items} query={query} sorted={sorted} />
</section>
</main>);
}
