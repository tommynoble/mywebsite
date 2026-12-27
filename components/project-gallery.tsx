import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import styles from "./project-gallery.module.css"

const projects = [
  ["dining", "YenDidii", "iOS app", "A shared table for guests and hosts in Ghana.", "yendidi"],
  ["audio", "Voc Ryder", "Culdaet Audio  /  Plug-in", "Giving engineers control over automatic vocal levels.", "culdaet-audio"],
  ["sport", "Scout Cam", "Mobile prototype", "Helping scouts find players while families control visibility.", "scout-cam"],
  ["web", "Culdaet Audio", "Website", "Guiding producers from a recording problem to the right plug-in.", "culdaet-website"],
  ["finance", "Snapciet", "Web app", "Tracking receipt scans and correcting errors in one place.", "snapciet"],
  ["host", "YenDidii", "Website", "After helping design the app, I built its public website for the App Store submission.", "yendidii-website"],
] as const

function Phone({file,side}: {file:string,side:string}) {
  return <div className={styles.phone+" "+styles[side]}>
    <Image src={"/images/"+file} fill sizes="(max-width:767px) 40vw, 240px" alt="" className="object-cover object-top"/>
  </div>
}
function Artwork({kind}:{kind:string}) {
  if (kind==="dining") return <>
    <Phone file="yendidii-figma/H-01.png" side="behind"/>
    <Phone file="yendidii-figma/G-01.png" side="front"/>
  </>
  if (kind==="sport") return <>
    <div className={styles.pitch}/>
    <Phone file="scout-cam/review-clips.png" side="review"/>
    <Phone file="scout-cam/player-profile.png" side="player"/>
  </>
  if (kind==="audio") return <>
    <svg className={styles.wave} viewBox="0 0 560 180" aria-hidden="true">
      {Array.from({length:141},(_,i)=>{
        const h=6+Math.abs(Math.sin(i*.085)*Math.cos(i*.139))*(50+30*Math.cos(i*.77))
        return <line key={i} x1={i*4} x2={i*4} y1={90-h} y2={90+h} stroke="currentColor" strokeWidth="1.5"/>
      })}
    </svg>
    <div className={styles.plugin}><Image src="/images/culdaet/figma-rider.png" alt="" width={1026} height={548} sizes="(max-width:767px) 80vw, 520px"/></div>
  </>
  const image=kind==="web"?"culdaet/home.png":kind==="host"?"yendidii-website/home.jpg":"snapciet/dashboard-v2.jpg"
  return <div className={styles.browser}>
    <div className={styles.bar}><i/><i/><i/><span>{kind==="web"?"culdaetaudio.com":kind==="host"?"yendidii.com":"snapciet.com"}</span></div>
    <div className={styles.page}><Image src={"/images/"+image} fill alt="" sizes="(max-width:767px) 82vw, 520px" className="object-cover object-top"/></div>
  </div>
}
export function ProjectGallery({all=false}:{all?:boolean}){
  return <div className={styles.gallery}>
    {projects.slice(0,all?6:4).map(([kind,title,type,summary,slug])=>
      <Link key={slug} href={"/work/"+slug} className={styles.card+" "+styles[kind]}>
        <div className={styles.art} aria-hidden="true"><Artwork kind={kind}/></div>
        <div className={styles.heading}>
          <p>{type}</p>
          <h3>{title}</h3>
        </div>
        <span className={styles.arrow}><ArrowUpRight size={22} aria-hidden/></span>
        <span className="sr-only">{summary} View case study</span>
      </Link>
    )}
  </div>
}
