import { useState } from 'react';
import { TopBar, CollectionGrid, CollectionSearch, SortButton, TileGrid, FAQ, AuthForm, DonationForm, DemoForm, SearchInput } from '../components/Shared';
const items = [{"id": 0, "question": "What is the Internet Archive?", "answer": "The Internet Archive is a digital library that\n                            provides free access to collections of digital\n                            materials, including websites, books, audio,\n                            videos, and more."}, {"id": 1, "question": "How do I use the Wayback Machine?", "answer": "Visit the Wayback Machine, enter a website URL,\n                            and browse its available archived snapshots."}, {"id": 2, "question": "How can I support the Internet Archive?", "answer": "You can support the Internet Archive through\n                            donations and by helping spread awareness of\n                            its digital preservation mission."}];
export default function Help(){
 const [query,setQuery]=useState(''); const [sorted,setSorted]=useState(false);
 return (<main>

<section className={"help-hero"}>
<div className={"container text-center"}>
<h1>Internet Archive<br />Help Center</h1>
<p>How can we help you?</p>

<DemoForm className={"help-search mx-auto"} role={"search"}>
<div className={"input-group"}>
<SearchInput type={"search"} className={"form-control"} placeholder={"Search for help..."} aria-label={"Search help center"} />
<button className={"btn"} type={"submit"} aria-label={"Search"}>
<i className={"bi bi-search"}></i>
</button>
</div>
</DemoForm>
</div>
</section>

<section className={"help-categories"}>
<div className={"container"}>
<div className={"grid grid-cols-12 gap-4 justify-center"}>

<div className={"col-span-12 sm:col-span-6 lg:col-span-4"}>
<a href={"#archive"} className={"help-card card h-full no-underline"}>
<div className={"card-body text-center"}>
<i className={"bi bi-folder-fill help-folder"}></i>
<h5 className={"card-title"}>Archive.org</h5>
</div>
</a>
</div>

<div className={"col-span-12 sm:col-span-6 lg:col-span-4"}>
<a href={"#donations"} className={"help-card card h-full no-underline"}>
<div className={"card-body text-center"}>
<i className={"bi bi-folder-fill help-folder"}></i>
<h5 className={"card-title"}>Donations</h5>
</div>
</a>
</div>

<div className={"col-span-12 sm:col-span-6 lg:col-span-4"}>
<a href={"#organization"} className={"help-card card h-full no-underline"}>
<div className={"card-body text-center"}>
<i className={"bi bi-folder-fill help-folder"}></i>
<h5 className={"card-title"}>Internet Archive Org.</h5>
</div>
</a>
</div>

<div className={"col-span-12 sm:col-span-6 lg:col-span-4"}>
<a href={"#reports"} className={"help-card card h-full no-underline"}>
<div className={"card-body text-center"}>
<i className={"bi bi-folder-fill help-folder"}></i>
<h5 className={"card-title"}>Reports</h5>
</div>
</a>
</div>

<div className={"col-span-12 sm:col-span-6 lg:col-span-4"}>
<a href={"#resources"} className={"help-card card h-full no-underline"}>
<div className={"card-body text-center"}>
<i className={"bi bi-folder-fill help-folder"}></i>
<h5 className={"card-title"}>Resource Guides</h5>
</div>
</a>
</div>

<div className={"col-span-12 sm:col-span-6 lg:col-span-4"}>
<a href={"#wayback"} className={"help-card card h-full no-underline"}>
<div className={"card-body text-center"}>
<i className={"bi bi-folder-fill help-folder"}></i>
<h5 className={"card-title"}>The Wayback Machine</h5>
</div>
</a>
</div>
</div>
</div>
</section>

<section className={"help-faq"}>
<div className={"container"}>
<h2 className={"text-center mb-4"}>Frequently Asked Questions</h2>

<FAQ items={items} />
</div>
</section>
</main>);
}
