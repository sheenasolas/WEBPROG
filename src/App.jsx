import {useState,useEffect} from 'react';
import {Navbar} from './components/Shared';
import ArtAndMusic from './pages/ArtAndMusic';
import MagazineRack from './pages/MagazineRack';
import Events from './pages/Events';
import Help from './pages/Help';
import Donate from './pages/Donate';
import Login from './pages/Login';
import AudiobooksAndPoetry from './pages/AudiobooksAndPoetry';
import WebCrawls from './pages/WebCrawls';
import About from './pages/About';
import EbooksAndText from './pages/EbooksAndText';
import Home from './pages/Home';
import MovingImageArchive from './pages/MovingImageArchive';
import Contact from './pages/Contact';
import Projects from './pages/Projects';
const routes={"art-and-music":ArtAndMusic,"the-magazine-rack":MagazineRack,"events":Events,"help":Help,"donate":Donate,"login":Login,"audiobooks-and-poetry":AudiobooksAndPoetry,"web-crawls":WebCrawls,"about":About,"ebooks-and-text":EbooksAndText,"":Home,"moving-image-archive":MovingImageArchive,"contact":Contact,"projects":Projects};
export default function App(){const [route,setRoute]=useState(location.hash.startsWith('#/')?location.hash:'#/');useEffect(()=>{const change=()=>{if(location.hash.startsWith('#/')){setRoute(location.hash);window.scrollTo(0,0)}};window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change)},[]);const Page=routes[route.replace(/^#\//,'').split('#')[0]];return <><Navbar/>{Page?<Page key={route}/>:<main className='container py-5'><h1>Page not available</h1><a href='#/'>Return home</a></main>}</>}