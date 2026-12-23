import Image from "next/image";
import { CSSProperties, ReactNode } from "react";
import Icon from "./Icon";
import u from "./ProjectScreens.module.css";

// What the laptop shows for each project. Some are real screenshots of the live site (Shot), the rest are drawn
// UI previews with sample data.

/** The order things appear in once the screen turns on. */
const d = (n: number) => ({ "--d": n }) as CSSProperties;

/** The window every preview sits in: a slim bar, then the app. */
function App({ title, live, light = false, children }: { title: string; live: boolean; light?: boolean; children: ReactNode }) {
  return (
    <div className={`${u.app} ${live ? u.live : ""} ${light ? u.light : ""}`}>
      <div className={u.bar}>
        <i /><i /><i />
        <span>{title}</span>
        <em>UI preview · sample data</em>
      </div>
      <div className={u.body}>{children}</div>
    </div>
  );
}

const Pill = ({ children, tone = "" }: { children: ReactNode; tone?: string }) => <span className={`${u.pill} ${tone && u[tone]}`}>{children}</span>;

function Esim({ live }: { live: boolean }) {
  const rows = [["8994 •••• 4821", "Prepaid 5 GB", "Active", "on"], ["8994 •••• 1307", "Prepaid 10 GB", "Pending", ""], ["8994 •••• 9052", "Postpaid", "Active", "on"], ["8994 •••• 6618", "Prepaid 5 GB", "Failed", "dim"], ["8994 •••• 2740", "Postpaid", "Active", "on"], ["8994 •••• 7384", "Prepaid 10 GB", "Active", "on"], ["8994 •••• 5519", "Postpaid", "Pending", ""], ["8994 •••• 3066", "Prepaid 5 GB", "Active", "on"]];
  return (
    <App title="eSIM management" live={live} light>
      <nav className={`${u.side} ${u.rise}`} style={d(0)}>
        {[["globe", "Overview"], ["sim", "eSIM profiles"], ["bolt", "Activations"], ["users", "Customers"], ["chart", "Reports"]].map(([icon, name], i) => (
          <span key={name} className={i === 1 ? u.current : ""}><Icon name={icon as "globe"} />{name}</span>
        ))}
      </nav>
      <div className={u.col} style={{ flex: 1, minWidth: 0 }}>
        <div className={`${u.row} ${u.rise}`} style={d(1)}>
          <h4 className={u.h2}>eSIM profiles</h4>
          <span className={u.search}>Search by ICCID or number</span>
          <span className={u.button}>+ New profile</span>
        </div>
        <div className={u.stats}>
          {[["Active", "12,480"], ["Pending", "214"], ["Failed", "9"]].map(([name, value], i) => (
            <div key={name} className={`${u.card} ${u.rise}`} style={d(2 + i)}><p className={u.label}>{name}</p><p className={u.big}>{value}</p></div>
          ))}
        </div>
        <div className={`${u.table} ${u.rise}`} style={d(5)}>
          <p className={u.th}><span>ICCID</span><span>Plan</span><span>Status</span><span>Updated</span></p>
          {rows.map(([iccid, plan, status, tone], i) => (
            <p key={iccid} className={u.tr} style={d(6 + i)}><span>{iccid}</span><span>{plan}</span><span><Pill tone={tone}>{status}</Pill></span><span className={u.muted}>{i + 1}m ago</span></p>
          ))}
        </div>
      </div>
    </App>
  );
}

function Crm({ live }: { live: boolean }) {
  const customers = [["N", "Nimal P.", "Typing…", "on"], ["A", "Ayesha K.", "Waiting 2 min", ""], ["K", "Kasun D.", "With agent", "dim"], ["T", "Tharindu S.", "Waiting 5 min", ""], ["D", "Dilani R.", "With agent", "dim"], ["R", "Ruwan M.", "Typing…", "on"], ["S", "Sanduni W.", "Waiting 1 min", ""]];
  const bars = [46, 62, 38, 74, 88, 54, 70];
  return (
    <App title="Cleveri" live={live}>
      <div className={u.col} style={{ flex: 1, minWidth: 0 }}>
        <div className={u.stats}>
          {[["Open chats", "24"], ["First reply", "1m 40s"], ["Resolved today", "118"]].map(([name, value], i) => (
            <div key={name} className={`${u.card} ${u.rise}`} style={d(i)}><p className={u.label}>{name}</p><p className={u.big}>{value}</p></div>
          ))}
        </div>
        <div className={u.split}>
          <div className={`${u.card} ${u.rise}`} style={{ ...d(3), flex: 1.15 }}>
            <p className={u.label}><span className={u.pulse} />Live customers</p>
            {customers.map(([initial, name, status, tone]) => (
              <div key={name} className={u.person}><span className={u.avatar}>{initial}</span><b>{name}</b><Pill tone={tone}>{status}</Pill></div>
            ))}
          </div>
          <div className={u.col} style={{ flex: 1, gap: "1.6cqw" }}>
            <div className={`${u.card} ${u.rise}`} style={{ ...d(4), flex: 1 }}>
              <p className={u.label}>Conversations · this week</p>
              <div className={u.bars}>{bars.map((h, i) => <i key={i} style={{ "--h": `${h}%`, "--d": i } as CSSProperties} />)}</div>
            </div>
            <div className={`${u.card} ${u.rise}`} style={d(5)}>
              <p className={u.label}>Agents</p>
              <div className={u.agents}>{[["Online", 4], ["Away", 2], ["Offline", 1]].map(([name, n]) => <span key={name}><b>{n}</b>{name}</span>)}</div>
            </div>
          </div>
        </div>
      </div>
    </App>
  );
}

/** A real screenshot of the live site, in a browser window. */
function Shot({ src, height, url, live }: { src: string; height: number; url: string; live: boolean }) {
  return (
    <div className={`${u.app} ${u.shot} ${live ? u.live : ""}`}>
      <div className={u.bar}>
        <i /><i /><i />
        <span className={u.url}>{url}</span>
        <em>Live site</em>
      </div>
      {/* the whole page, taller than the screen: Showcase sets --sc (0 to 1) on the article and the page scrolls with it */}
      <div className={u.page} style={{ "--k": height / 1440 } as CSSProperties}>
        <Image src={src} alt="" width={1440} height={height} sizes="(max-width: 700px) 100vw, 60vw" />
      </div>
    </div>
  );
}

const Meribel = ({ live }: { live: boolean }) => <Shot src="/shots/meribel-page.webp" height={3900} url="meribel.lk" live={live} />;
const Sitharana = ({ live }: { live: boolean }) => <Shot src="/shots/sitharana-page.webp" height={3370} url="sitharana.sab.ac.lk" live={live} />;
const Auditorium = ({ live }: { live: boolean }) => <Shot src="/shots/auditorium-page.webp" height={1445} url="auditorium2.sab.ac.lk" live={live} />;

const SCREENS = { meribel: Meribel, esim: Esim, crm: Crm, auditorium: Auditorium, sitharana: Sitharana };

/** The preview for one project. It plays its entrance when `live` turns on. */
export default function ProjectScreen({ name, live }: { name: keyof typeof SCREENS; live: boolean }) {
  const Screen = SCREENS[name];
  return <Screen live={live} />;
}
