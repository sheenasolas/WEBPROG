import { useState } from 'react';
import { TopBar, CollectionGrid, CollectionSearch, SortButton, TileGrid, FAQ, AuthForm, DonationForm, DemoForm, SearchInput } from '../components/Shared';
const items = [{"id": 1, "title": "Web Crawls", "image": "https://plus.unsplash.com/premium_photo-1661878265739-da90bc1af051?q=80&w=1086&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "href": "#/web-crawls", "kind": "tile-category"}, {"id": 2, "title": "eBooks and Text", "image": "https://images.unsplash.com/photo-1609895720459-394a6a8c99ed?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "href": "#/ebooks-and-text", "kind": "tile-category"}, {"id": 3, "title": "Moving Image Archive", "image": "https://plus.unsplash.com/premium_photo-1682146720153-4d5bdf56f143?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "href": "#/moving-image-archive", "kind": "tile-category"}, {"id": 4, "title": "Audio Books & Poetry", "image": "https://plus.unsplash.com/premium_photo-1752533865844-04292c62fbd9?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "href": "#/audiobooks-and-poetry", "kind": "tile-collection"}, {"id": 5, "title": "Art & Music", "image": "https://images.unsplash.com/photo-1507838153414-b4b713384a76?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3Dg", "href": "#/art-and-music", "kind": "tile-collection"}, {"id": 6, "title": "The Magazine Rack", "image": "https://images.unsplash.com/photo-1724961223462-879f7b5006c4?q=80&w=1175&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D", "href": "#/the-magazine-rack", "kind": "tile-collection"}];
export default function Home(){
 const [query,setQuery]=useState(''); const [sorted,setSorted]=useState(false);
 return (<main>

<section className={"hero"} style={{"backgroundImage": "url('https://blog.archive.org/wp-content/uploads/2014/01/prettypews.jpg')"}}>
<div className={"container"}>
<div className={"grid grid-cols-12 gap-4 items-start"}>
<div className={"col-span-12 md:col-span-5 lg:col-span-4"}>
<DemoForm className={"login-card"} aria-label={"User login"}>
<label htmlFor={"username"} className={"syne text-xl"}>USERNAME</label>
<input id={"username"} name={"username"} type={"text"} className={"form-control rounded-none mb-3"} autoComplete={"username"} />
<label htmlFor={"password"} className={"syne text-xl"}>PASSWORD</label>
<input id={"password"} name={"password"} type={"password"} className={"form-control rounded-none mb-2"} autoComplete={"current-password"} />
<div className={"flex justify-between items-center mb-3"}>
<small className={"syne"}>
<a href={"#/login"} className={"text-black no-underline"}>Forgot your password?</a> |
                  <a href={"#/login#signup"} className={"text-black no-underline"}>Sign Up</a>
</small>
<button type={"submit"} className={"btn btn-pink"}>LOG IN</button>
</div>
<hr className={"login-divider"} />
<label htmlFor={"file-upload"} className={"syne text-xl flex justify-between items-center upload-label"}>
                UPLOAD A FILE
                <img src={"./upload-icon.svg"} alt={""} width={"30"} height={"20"} />
</label>
<input id={"file-upload"} name={"file-upload"} type={"file"} className={"sr-only"} />
</DemoForm>
</div>
<div className={"col-span-12 md:col-span-7 lg:col-span-8"}>
<DemoForm className={"flex search-form"} role={"search"} aria-label={"Search"}>
<SearchInput className={"form-control mr-2"} type={"search"} placeholder={"Search the archive"} aria-label={"Search"} />
<button className={"btn btn-pink"} type={"submit"}>Search</button>
</DemoForm>
</div>
</div>
</div>
</section>

<section className={"py-5"} id={"projects"} aria-labelledby={"cat-title"}>
<div className={"container"}>
<h2 id={"cat-title"} className={"syne section-title text-center mb-4"}>TOP CATEGORIES</h2>
<TileGrid items={items} kind={"tile-category"} />
</div>
</section>

<section className={"pb-5"} id={"events"}>
<div className={"container"}>
<article className={"featured grid grid-cols-12 gap-3 items-center mx-0"}>
<div className={"col-span-12 md:col-span-3 text-center"}>
<img src={"https://blog.archive.org/wp-content/uploads/2026/11/Salon-Logos-Background-2-2048x1071-1-1024x536.png"} className={"max-w-full h-auto"} alt={"Preserving 30 Years of Salon Journalism"} />
</div>
<div className={"col-span-12 md:col-span-9"}>
<h3 className={"syne text-dark-pink text-base"}>
              Preserving 30 Years of Salon Journalism
            </h3>
<p className={"syne text-sm mb-3"}>
              When Salon launched in 1995, the web was still finding its voice. One of the first major publications born on the internet, Salon helped define a new kind of digital journalism, bringing together politics, culture, criticism, and ideas for a generation of online readers.

After 31 years, Salon has announced that it is ceasing publication. But thanks to web archiving, the stories don’t have to disappear.
            </p>
<div className={"md:text-right"}>
<a className={"btn btn-pink"} href={"https://blog.archive.org/"} target={"_blank"} rel={"noopener noreferrer"}>READ MORE</a>
</div>
</div>
</article>
</div>
</section>

<section className={"pb-5"} aria-labelledby={"col-title"}>
<div className={"container"}>
<h2 id={"col-title"} className={"syne section-title text-center mb-4"}>TOP COLLECTIONS</h2>
<TileGrid items={items} kind={"tile-collection"} />
</div>
</section>
</main>);
}
