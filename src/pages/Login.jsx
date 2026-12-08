import { useState } from 'react';
import { TopBar, CollectionGrid, CollectionSearch, SortButton, TileGrid, FAQ, AuthForm, DonationForm, DemoForm, SearchInput } from '../components/Shared';
const items = [];
export default function Login(){
 const [query,setQuery]=useState(''); const [sorted,setSorted]=useState(false);
 return (<main className={"auth-wrap"} style={{"backgroundImage": "url('https://blog.archive.org/wp-content/uploads/2014/01/prettypews.jpg')"}}>
<div className={"container"}>
<div className={"grid grid-cols-12 justify-center"}>
<div className={"col-span-12 sm:col-span-10 md:col-span-7 lg:col-span-5"}>
<AuthForm />
</div>
</div>
</div>
</main>);
}
