import { useState } from 'react';
import { TopBar, CollectionGrid, CollectionSearch, SortButton, TileGrid, FAQ, AuthForm, DonationForm, DemoForm, SearchInput } from '../components/Shared';
const items = [{"id": 1, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 2, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 3, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 4, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 5, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 6, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 7, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 8, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 9, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 10, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 11, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}, {"id": 12, "title": "Archive Team", "image": "https://upload.wikimedia.org/wikipedia/commons/b/b8/Internet_Archive_Greek_temple_logo_with_wordmarked_front.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"}];
export default function AudiobooksAndPoetry(){
 const [query,setQuery]=useState(''); const [sorted,setSorted]=useState(false);
 return (<main className={"container audiobooksandpoetry-page"}>

<TopBar prefix={"abp"} />

<section className={"grid grid-cols-12 items-center audiobooksandpoetry-intro"}>
<div className={"col-span-12 md:col-span-4 text-center"}>
<img src={"https://plus.unsplash.com/premium_photo-1752533865844-04292c62fbd9?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"} alt={"Audiobooks and Poetry"} className={"audiobooksandpoetry-image"} />
</div>
<div className={"col-span-12 md:col-span-8"}>
<h1 className={"audiobooksandpoetry-title"}>Audio Books & Poetry</h1>
<p className={"audiobooksandpoetry-description"}>
                    Listen to free audio books and poetry recordings! 
                    This library of audio books and poetry features digital recordings and MP3's 
                    from the Naropa Poetics Audio Archive, 
                    LibriVox, Project Gutenberg, Maria Lectrix, and Internet Archive users.
                </p>
</div>
</section>

<nav className={"audiobooksandpoetry-navigation"} aria-label={"Audiobooks and Poetry sections"}>
<a href={"#collection"} className={"active"}>Collection</a>
<a href={"#/forum"}>Forum</a>
<a href={"#/about"}>About</a>
</nav>

<section id={"collection"} className={"audiobooksandpoetry-collection"}>
<div className={"grid grid-cols-12 items-center gap-3"}>
<div className={"col-span-12 md:col-span-2"}>
<h2 className={"ebooksandtext-count"}>25,422,626</h2>
<p className={"ebooksandtext-results-label"}>Results</p>
</div>
<div className={"col-span-10 md:col-span-9"}>
<CollectionSearch query={query} setQuery={setQuery} className={"audiobooksandpoetry-collection-search"} />
</div>
<div className={"col-span-2 md:col-span-1 text-right"}>
<SortButton sorted={sorted} setSorted={setSorted} className={"audiobooksandpoetry-filter"} />
</div>
</div>

<CollectionGrid items={items} query={query} sorted={sorted} />
</section>
</main>);
}
