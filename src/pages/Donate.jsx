import { useState } from 'react';
import { TopBar, CollectionGrid, CollectionSearch, SortButton, TileGrid, FAQ, AuthForm, DonationForm, DemoForm, SearchInput } from '../components/Shared';
const items = [];
export default function Donate(){
 const [query,setQuery]=useState(''); const [sorted,setSorted]=useState(false);
 return (<main className={"container webcrawls-page"}>

<TopBar prefix={"wc"} />

<section className={"donate-page"}>
<div className={"donate-overlay-text"}>
<h1>Place a Donation!</h1>
</div>
</section>

<section className={"donate-banner"} style={{"backgroundImage": "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpAfnvlN9skh7BoTVdjuuAxPjekINxoavvYrhT_4K671Agp2F6vJQmuSw&s=10')"}}>

<div className={"donate-patron-image"}>
<img src={"https://smartcdn.gprod.postmedia.digital/vancouversun/wp-content/uploads/2022/06/0616-internet-archive-w.jpg"} alt={"Brewster Kahle, Founder of Internet Archive"} />
<div className={"patron-name"}>
<h5>Brewster Kahle</h5>
<p>Founder & Digital Librarian</p>
</div>
</div>

<div className={"donate-patron-message"}>
<p>Dear Patron,</p>
<p>
                For more than two and a half decades, we have collected,
                preserved, and shared our digital cultural artifacts.
                Thanks to the generosity of our patrons, the Internet Archive
                has grown from a small preservation project into a vital
                library that serves millions of people each year. Our work
                has impacted the lives of so many of our users who value
                free and open access to information.
            </p>
<p>
                From the beginning, it was important for the Internet Archive
                to be a nonprofit, because it works for the people. Its
                motives had to be transparent; it had to last a long time.
                That's why we don't charge for access, sell user data, or
                run ads, even while we offer free resources to citizens
                everywhere.
            </p>
<p>
                If you can't imagine a future without the Internet Archive,
                please consider supporting our work. Your support will help
                us build the library of the future.
            </p>
<p>Thank you for joining me.</p>
</div>
</section>

<section className={"donate-content"}>
<div className={"grid grid-cols-12 gap-4 items-start"}>

<div className={"col-span-12 lg:col-span-5"}>
<div className={"other-donations"}>
<h2 className={"other-heading"}>Other Ways To Donate:</h2>
<p>
<strong>Checks (US Currency Only):</strong><br />
                            Mail your donation to:
                        </p>
<p>
                            Internet Archive<br />
                            C/O Philanthropy Department<br />
                            P.O. Box 45148<br />
                            San Francisco, California 94145-0148
                        </p>
<p>
                            In order to ensure you receive an
                            acknowledgement of your gift as quickly
                            as possible, please include an email
                            address with your mailed donation.
                            We regret that we cannot accept cash donations.
                        </p>
<p>
<strong>Stock or Wire Transfer:</strong><br />
                            If you would like to make a stock or wire
                            transfer gift, please reach out to our
                            philanthropy team.
                        </p>
<p>
                            Email:
                            <a href={"mailto:donations@archive.org"}>
                                donations@archive.org
                            </a>
</p>
</div>
</div>

<div className={"col-span-12 lg:col-span-7"}>
<DonationForm />
</div>
</div>

<div className={"donate-privacy"}>
<p>
                By donating, you will receive occasional donor-related
                emails from the Internet Archive. We do not sell or
                trade your information with anyone. You can unsubscribe
                at any time.
            </p>
</div>
</section>
</main>);
}
