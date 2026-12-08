import { useState } from 'react';
import { TopBar, CollectionGrid, CollectionSearch, SortButton, TileGrid, FAQ, AuthForm, DonationForm, DemoForm, SearchInput } from '../components/Shared';
const items = [];
export default function Contact(){
 const [query,setQuery]=useState(''); const [sorted,setSorted]=useState(false);
 return (<main className={"container webcrawls-page"}>

<TopBar prefix={"wc"} />
<section className={"about-background"} style={{"backgroundImage": "url('https://upload.wikimedia.org/wikipedia/commons/9/91/Internet_Archive_-_5079018246.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original')"}}>
<div className={"about-overlay-text"}>
<p>Contact us!</p>
</div>
</section>

<section className={"contact-information"}>
<div className={"container"}>
<div className={"grid grid-cols-12 gap-4 justify-center"}>

<div className={"col-span-12 sm:col-span-6 lg:col-span-4"}>
<div className={"contact-card card h-full"}>
<div className={"card-body text-center"}>
<i className={"bi bi-house-door contact-icon"}></i>
<p className={"contact-details"}>
                                300 Funston Avenue<br />
                                San Francisco, CA 94118
                            </p>
</div>
</div>
</div>

<div className={"col-span-12 sm:col-span-6 lg:col-span-4"}>
<div className={"contact-card card h-full"}>
<div className={"card-body text-center"}>
<i className={"bi bi-telephone contact-icon"}></i>
<p className={"contact-details"}>
<a href={"tel:4155616767"}>415-561-6767</a>
</p>
</div>
</div>
</div>

<div className={"col-span-12 sm:col-span-6 lg:col-span-4"}>
<div className={"contact-card card h-full"}>
<div className={"card-body text-center"}>
<i className={"bi bi-chat-square contact-icon"}></i>
<p className={"contact-details"}>
                                415-840-0391
                            </p>
</div>
</div>
</div>
</div>

<div className={"contact-description"}>
<p>
                    Tours are open most Friday afternoons at 1:00pm PST
                    and by appointment.
                </p>
<p>
                    Friday's tours are public, free and on a drop-in basis.
                    Email info@archive.org, if you plan to bring a group
                    to a tour on Friday's that is ten people or larger.
                    Prior to your visit, we recommend familiarizing
                    yourself with our services via our blog, help desk,
                    or creating a free archive.org account. We encourage
                    coming with questions.
                </p>
<p>
                    Note: while we aim to ensure a guide will be available
                    to lead tours, coinciding holidays or extenuating
                    circumstances may arise where we cannot accommodate
                    public tours on a particular Friday.
                </p>
</div>
</div>
</section>
</main>);
}
