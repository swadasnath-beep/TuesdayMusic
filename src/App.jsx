import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  AudioLines,
  CalendarDays,
  Check,
  ChevronRight,
  CircleHelp,
  Clock3,
  Command,
  Compass,
  Image,
  LayoutDashboard,
  MessageCircle,
  Moon,
  Music2,
  NotebookPen,
  Palette,
  Plus,
  Play,
  Search,
  Trash2,
  Sun,
  Upload,
  Volume2,
} from "lucide-react";

const navigation = [
  { label: "Home", icon: LayoutDashboard },
  { label: "Tuesday Chat", icon: MessageCircle },
  { label: "Image Studio", icon: Image },
  { label: "Music Studio", icon: Music2 },
  { label: "Tasks", icon: Check },
  { label: "Notes", icon: NotebookPen },
];

const today = new Intl.DateTimeFormat("en", {
  weekday: "long",
  month: "long",
  day: "numeric",
}).format(new Date());

function getInitialTheme() {
  try {
    return window.localStorage.getItem("tuesday-theme") === "light"
      ? "light"
      : "dark";
  } catch (error) {
    console.warn("Unable to read the saved theme; using dark mode.", error);
    return "dark";
  }
}

const TASK_LIBRARY = [
    "Drink a full glass of water",
    "Stretch for five minutes",
    "Take a ten-minute walk",
    "Write down three things you appreciate",
    "Clear one small cluttered area",
    "Plan tomorrow's most important task",
    "Reply to one overdue message",
    "Read ten pages of a book",
    "Take a screen-free break",
    "Prepare a healthy snack",
    "Make your bed",
    "Open the windows for fresh air",
    "Do a quick desk reset",
    "Write one positive affirmation",
    "Listen to a calming song",
    "Practice deep breathing",
    "Finish one task you have been avoiding",
    "Put tomorrow's essentials near the door",
    "Update a small personal goal",
    "Review this week's calendar",
    "Organize one folder on your device",
    "Back up important files",
    "Delete five unnecessary emails",
    "Unsubscribe from one mailing list",
    "Save a useful reference",
    "Update a password you rarely use",
    "Charge an essential device",
    "Clean your phone screen",
    "Take five photos of something beautiful",
    "Test the smoke alarm in your home",
    "Send a thoughtful text to someone",
    "Call a friend or family member",
    "Leave a genuine compliment",
    "Schedule time with someone you miss",
    "Resolve one small misunderstanding",
    "Write someone a thank-you note",
    "Share an idea with a colleague",
    "Ask someone how their day is going",
    "Offer help to someone nearby",
    "Reconnect with an old friend",
    "Learn one new word",
    "Watch a short educational video",
    "Try a five-minute meditation",
    "Complete a puzzle or brain teaser",
    "Practice a skill for fifteen minutes",
    "Write a short journal entry",
    "Learn one fact about a topic you enjoy",
    "Review a past mistake without judgment",
    "Set an intention for the next hour",
    "Choose an outfit for tomorrow",
    "Cook a meal from ingredients you already have",
    "Try a new recipe",
    "Pack a healthy lunch",
    "Plan three meals for the week",
    "Check your kitchen inventory",
    "Wash one kitchen appliance",
    "Drink a cup of tea slowly",
    "Eat a meal away from screens",
    "Add vegetables to your next meal",
    "Clean one reusable bottle or container",
    "Take a vitamin or medication as prescribed",
    "Go outside and notice the weather",
    "Rest your eyes for a minute",
    "Do ten gentle body stretches",
    "Check in with your energy level",
    "Practice good posture",
    "Schedule a health appointment",
    "Take a relaxing shower",
    "Put on clothes that make you feel good",
    "Give yourself a proper rest break",
    "Name one worry and write its next step",
    "Write down a goal for the month",
    "Identify one thing slowing you down",
    "Break a large task into three small steps",
    "Spend ten minutes planning a project",
    "Celebrate a small win",
    "Review one completed task",
    "Set a reminder for an important date",
    "Clear your most recent notification list",
    "Choose a stop time for work",
    "Create a simple list for tomorrow",
    "Water an indoor plant",
    "Take out recyclable materials",
    "Clean one mirror or window",
    "Sweep or vacuum a small area",
    "Wash a handful of dishes",
    "Fold one pile of laundry",
    "Refill a household supply",
    "Check the refrigerator for leftovers",
    "Organize one kitchen drawer",
    "Donate one item you no longer use",
    "List one expense in your budget",
    "Check your account balance",
    "Move a small amount into savings",
    "Review one subscription",
    "Prepare the next bill for payment",
    "Choose one low-cost evening activity",
    "Spend fifteen minutes in silence",
    "Visit a place you enjoy nearby",
    "Create a playlist for a current mood",
  ];

  function getDateKey(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function hashString(value) {
    let hash = 2166136261;
    for (let index = 0; index < value.length; index += 1) {
      hash ^= value.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function getDailyTasks(dateKey) {
    let seed = hashString(dateKey);
    const shuffled = [...TASK_LIBRARY];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const swapIndex = seed % (index + 1);
      [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }
    return shuffled.slice(0, 5);
  }

  function readStoredValue(key, fallback) {
    try {
      const saved = window.localStorage.getItem(key);
      return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
      console.warn(`Unable to read ${key}; using the default value.`, error);
      return fallback;
    }
  }

function IntroAnimation() {
  return (
    <div className="intro" aria-label="Tuesday AI starting" role="status">
      <div className="intro-orbit intro-orbit-one" />
      <div className="intro-orbit intro-orbit-two" />
      <div className="intro-content">
        <div className="intro-logo">
          <img src="/TUESDAY.ico" alt="" />
          <span className="intro-logo-glow" />
        </div>
        <p className="intro-eyebrow">YOUR PERSONAL INTELLIGENCE</p>
        <h1>TUESDAY <span>AI</span></h1>
        <p className="intro-tagline">Trusted AI Assistancy</p>
        <div className="intro-loader"><span /></div>
      </div>
      <div className="intro-grain" />
    </div>
  );
}

function Sidebar({ activePage, onNavigate }) {
  return (
    <aside className="sidebar">
      <button className="brand-lockup" onClick={() => onNavigate("Home")} aria-label="Tuesday AI home">
        <span className="brand-icon"><img src="/TUESDAY.ico" alt="" /></span>
        <span className="brand-copy">
          <strong>TUESDAY <em>AI</em></strong>
          <small>YOUR INTELLIGENCE SPACE</small>
        </span>
      </button>

      <div className="workspace-label">WORKSPACE</div>
      <nav className="primary-nav" aria-label="Main navigation">
        {navigation.map(({ label, icon: Icon }) => (
          <button
            className={`nav-item${activePage === label ? " active" : ""}`}
            key={label}
            onClick={() => onNavigate(label)}
            aria-current={activePage === label ? "page" : undefined}
          >
            <Icon size={17} strokeWidth={1.8} />
            <span>{label}</span>
            {label === "Home" && <span className="nav-indicator" />}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-divider" />
        <button
          className={`nav-item${activePage === "Customization" ? " active" : ""}`}
          onClick={() => onNavigate("Customization")}
        >
          <Palette size={17} strokeWidth={1.8} />
          <span>Customization</span>
        </button>
        <button
          className={`nav-item${activePage === "About" ? " active" : ""}`}
          onClick={() => onNavigate("About")}
        >
          <CircleHelp size={17} strokeWidth={1.8} />
          <span>About Tuesday</span>
        </button>
        <div className="sidebar-profile">
          <div className="profile-avatar">T</div>
          <div className="profile-copy">
            <strong>Tuesday AI</strong>
            <span>Personal workspace</span>
          </div>
          <span className="profile-status" title="Local workspace" />
        </div>
      </div>
    </aside>
  );
}

function WidgetHeading({ eyebrow, title, icon: Icon, action }) {
  return (
    <div className="widget-heading">
      <div className="widget-heading-copy">
        <span className="widget-eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
      </div>
      {action || <span className="widget-icon"><Icon size={17} strokeWidth={1.7} /></span>}
    </div>
  );
}

function Dashboard({ onNavigate, theme, onToggleTheme }) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <>
      <header className="topbar">
        <div className="breadcrumb"><span>Workspace</span><ChevronRight size={14} /><strong>Home</strong></div>
        <div className="topbar-actions">
          <span className="date-label"><CalendarDays size={15} />{today}</span>
          <span className="topbar-divider" />
          <button
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>
      </header>

      <main className="main-content">
        <section className="welcome-row">
          <div>
            <div className="welcome-kicker"><span className="live-dot" />YOUR SPACE, AT A GLANCE</div>
            <h1>{greeting}<span className="greeting-dot">.</span></h1>
            <p className="welcome-subtitle">A little more clarity for whatever today brings.</p>
          </div>
          <div className="today-mark">
            <span className="today-mark-top">TUESDAY AI</span>
            <span className="today-mark-bottom"><Clock3 size={14} />HERE FOR YOUR DAY</span>
          </div>
        </section>

        <section className="dashboard-grid" aria-label="Dashboard">
          <article className="widget news-widget">
            <WidgetHeading eyebrow="STAY IN THE KNOW" title="Daily news" icon={Compass} />
            <div className="empty-state news-empty">
              <span className="empty-orb"><Compass size={21} strokeWidth={1.5} /></span>
              <p>Your world, without the noise.</p>
              <span>Connect a news source to see your daily briefing here.</span>
            </div>
            <button className="text-link" onClick={() => onNavigate("Coming Next")}>
              Explore news sources <ArrowUpRight size={14} />
            </button>
          </article>

          <article className="widget up-next-widget">
            <WidgetHeading eyebrow="MAKE ROOM FOR WHAT MATTERS" title="Up next" icon={CalendarDays} />
            <div className="empty-state compact-empty">
              <span className="empty-orb"><Check size={19} strokeWidth={1.7} /></span>
              <div>
                <p>A little breathing room.</p>
                <span>Your tasks and reminders will live here.</span>
              </div>
            </div>
            <button className="add-task-button" onClick={() => onNavigate("Tasks")}>
              <Plus size={15} /> Add a task <ChevronRight size={14} />
            </button>
          </article>

          <article className="widget chat-widget">
            <div className="chat-decoration"><AudioLines size={70} strokeWidth={0.8} /></div>
            <span className="widget-eyebrow">A THOUGHT, A QUESTION, A PLAN</span>
            <h2>Let's think<br />it through.</h2>
            <p>Your ideas have a place to land. Start a conversation whenever you’re ready.</p>
            <button className="chat-cta" onClick={() => onNavigate("Tuesday Chat")}>
              Open Tuesday Chat <ArrowUpRight size={15} />
            </button>
            <span className="chat-sparkle sparkle-one">✳</span>
            <span className="chat-sparkle sparkle-two">✦</span>
          </article>

          <article className="widget customize-widget">
            <div className="customize-art">
              <div className="customize-swatch swatch-one" />
              <div className="customize-swatch swatch-two" />
              <div className="customize-swatch swatch-three" />
              <span className="customize-art-icon"><Palette size={19} /></span>
            </div>
            <div className="customize-copy">
              <span className="widget-eyebrow">MAKE IT YOURS</span>
              <h2>A space that feels like you.</h2>
              <button className="text-link" onClick={() => onNavigate("Customization")}>
                Explore appearance <ArrowUpRight size={14} />
              </button>
            </div>
          </article>

          <article className="widget more-widget">
            <WidgetHeading eyebrow="THERE'S MORE TO EXPLORE" title="Your toolkit" icon={Command} />
            <p className="toolkit-description">A thoughtful collection of tools, all in one place.</p>
            <div className="toolkit-links">
              <button onClick={() => onNavigate("Image Studio")}><span className="toolkit-icon image-tool"><Image size={16} /></span><span>Image Studio</span><ArrowUpRight size={14} /></button>
              <button onClick={() => onNavigate("Music Studio")}><span className="toolkit-icon music-tool"><Music2 size={16} /></span><span>Music Studio</span><ArrowUpRight size={14} /></button>
              <button onClick={() => onNavigate("Notes")}><span className="toolkit-icon notes-tool"><NotebookPen size={16} /></span><span>Notes & ideas</span><ArrowUpRight size={14} /></button>
            </div>
          </article>
        </section>

        <footer className="dashboard-footer">
          <span><span className="footer-spark">✳</span> Tuesday AI <span className="footer-separator">/</span> Your world. Your intelligence. Your Tuesday.</span>
          <button onClick={() => onNavigate("About")}>A little about us <ArrowUpRight size={13} /></button>
        </footer>
      </main>
    </>
  );
}

function TasksPage() {
  const dateKey = getDateKey();
  const dailyTasks = getDailyTasks(dateKey);
  const [completedByDate, setCompletedByDate] = useState(() =>
    readStoredValue("tuesday-completed-tasks", {}),
  );
  const [customTasks, setCustomTasks] = useState(() =>
    readStoredValue("tuesday-custom-tasks", []),
  );
  const [customTask, setCustomTask] = useState("");

  useEffect(() => {
    try {
      window.localStorage.setItem("tuesday-completed-tasks", JSON.stringify(completedByDate));
    } catch (error) {
      console.warn("Unable to save task progress.", error);
    }
  }, [completedByDate]);

  useEffect(() => {
    try {
      window.localStorage.setItem("tuesday-custom-tasks", JSON.stringify(customTasks));
    } catch (error) {
      console.warn("Unable to save custom tasks.", error);
    }
  }, [customTasks]);

  const completedToday = completedByDate[dateKey] || [];

  const toggleTask = (title) => {
    setCompletedByDate((previous) => {
      const previousDay = previous[dateKey] || [];
      const nextDay = previousDay.includes(title)
        ? previousDay.filter((task) => task !== title)
        : [...previousDay, title];
      return { ...previous, [dateKey]: nextDay };
    });
  };

  const addCustomTask = (event) => {
    event.preventDefault();
    const title = customTask.trim();
    if (!title) return;
    setCustomTasks((previous) => [
      ...previous,
      { id: `${Date.now()}-${previous.length}`, title, createdOn: dateKey },
    ]);
    setCustomTask("");
  };

  const removeCustomTask = (id) => {
    setCustomTasks((previous) => previous.filter((task) => task.id !== id));
  };

  return (
    <>
      <header className="topbar">
        <div className="breadcrumb"><span>Workspace</span><ChevronRight size={14} /><strong>Tasks</strong></div>
      </header>
      <main className="main-content workspace-page">
        <section className="workspace-heading">
          <div>
            <div className="welcome-kicker"><span className="live-dot" />DAILY MOMENTUM</div>
            <h1>Tasks<span className="greeting-dot">.</span></h1>
            <p className="welcome-subtitle">Five small choices for a more intentional day.</p>
          </div>
        </section>
        <div className="tasks-layout">
            <section className="task-panel">
              <div className="panel-heading">
                <div>
                  <span className="widget-eyebrow">YOUR FIVE FOR TODAY</span>
                  <h2>{completedToday.length} of 5 complete</h2>
                </div>
                <div className="task-progress" aria-label={`${completedToday.length} of 5 complete`}>
                  <span style={{ width: `${(completedToday.length / 5) * 100}%` }} />
                </div>
              </div>
              <div className="daily-task-list">
                {dailyTasks.map((title, index) => {
                  const isComplete = completedToday.includes(title);
                  return (
                    <button
                      className={`daily-task${isComplete ? " complete" : ""}`}
                      key={title}
                      onClick={() => toggleTask(title)}
                      aria-pressed={isComplete}
                    >
                      <span className="task-number">{String(index + 1).padStart(2, "0")}</span>
                      <span className="task-check">{isComplete ? <Check size={15} /> : null}</span>
                      <span className="task-title">{title}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            <aside className="custom-task-panel">
              <div className="panel-heading">
                <div>
                  <span className="widget-eyebrow">PERSONAL LIST</span>
                  <h2>My tasks</h2>
                </div>
                <span className="panel-count">{customTasks.length}</span>
              </div>
              <form className="task-form" onSubmit={addCustomTask}>
                <input
                  value={customTask}
                  onChange={(event) => setCustomTask(event.target.value)}
                  placeholder="Add a task..."
                  aria-label="New task"
                />
                <button type="submit" aria-label="Add task"><Plus size={16} /></button>
              </form>
              <div className="custom-task-list">
                {customTasks.length === 0 ? (
                  <div className="small-empty">Nothing extra yet. Keep it light.</div>
                ) : customTasks.map((task) => {
                  const isComplete = completedToday.includes(task.id);
                  return (
                    <div className={`custom-task${isComplete ? " complete" : ""}`} key={task.id}>
                      <button className="custom-task-toggle" onClick={() => toggleTask(task.id)} aria-pressed={isComplete}>
                        <span className="task-check">{isComplete ? <Check size={14} /> : null}</span>
                        <span>{task.title}</span>
                      </button>
                      <button className="icon-button" onClick={() => removeCustomTask(task.id)} aria-label={`Delete ${task.title}`}>
                        <Trash2 size={14} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </aside>
          </div>
      </main>
    </>
  );
}

function MusicPage() {
  const onlineTracks = [
    { title: "Ambient Light", artist: "SoundHelix", duration: "6:12", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", accent: "rose" },
    { title: "Open Horizon", artist: "SoundHelix", duration: "5:31", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", accent: "blue" },
    { title: "Still Between", artist: "SoundHelix", duration: "7:05", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", accent: "gold" },
    { title: "Night Signals", artist: "SoundHelix", duration: "5:03", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", accent: "green" },
  ];
  const [deviceTracks, setDeviceTracks] = useState([]);
  const [activeTrack, setActiveTrack] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeView, setActiveView] = useState("library");
  const audioRef = useRef(null);

  useEffect(() => () => {
    deviceTracks.forEach((track) => URL.revokeObjectURL(track.url));
  }, []);

  const uploadMusic = (event) => {
    const files = Array.from(event.target.files || []).filter((file) =>
      file.type.startsWith("audio/"),
    );
    const tracks = files.map((file) => ({
      title: file.name.replace(/\.[^.]+$/, ""),
      artist: "Your device",
      duration: "Local file",
      url: URL.createObjectURL(file),
      accent: "device",
    }));
    setDeviceTracks((previous) => [...previous, ...tracks]);
    if (tracks.length > 0) setActiveTrack(tracks[0]);
    event.target.value = "";
  };

  const playTrack = (track) => {
    setActiveTrack(track);
  };

  useEffect(() => {
    if (activeTrack && audioRef.current) {
      audioRef.current.load();
      audioRef.current.play().catch((error) => {
        console.info("Playback requires an additional user gesture.", error);
      });
    }
  }, [activeTrack]);

  const filteredOnlineTracks = onlineTracks.filter((track) =>
    `${track.title} ${track.artist}`
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase()),
  );

  const openWebSearch = (service) => {
    const query = encodeURIComponent(searchQuery.trim() || "ambient music");
    const url =
      service === "YouTube"
        ? `https://www.youtube.com/results?search_query=${query}`
        : `https://soundcloud.com/search?q=${query}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <header className="topbar">
        <div className="breadcrumb"><span>Workspace</span><ChevronRight size={14} /><strong>Music Studio</strong></div>
      </header>
      <main className="main-content workspace-page music-page">
        <section className="workspace-heading">
          <div>
            <div className="welcome-kicker"><span className="live-dot" />LISTEN WITH INTENTION</div>
            <h1>Music Studio<span className="greeting-dot">.</span></h1>
            <p className="welcome-subtitle">Your collection, ready for the moment.</p>
          </div>
          <label className="upload-button">
            <Upload size={15} />
            Upload music
            <input type="file" accept="audio/*" multiple onChange={uploadMusic} />
          </label>
        </section>

        <div className="music-tabs" aria-label="Music views">
          <button className={activeView === "library" ? "active" : ""} onClick={() => setActiveView("library")}>My music</button>
          <button className={activeView === "online" ? "active" : ""} onClick={() => setActiveView("online")}>Online browser</button>
        </div>

        {activeView === "library" ? (
          <section className="music-library">
            {deviceTracks.length === 0 ? (
              <div className="music-empty">
                <span className="empty-orb"><Music2 size={22} /></span>
                <h2>Bring your music here.</h2>
                <p>Upload tracks from this device to build a personal session.</p>
                <label className="chat-cta">
                  <Upload size={15} /> Choose audio
                  <input type="file" accept="audio/*" multiple onChange={uploadMusic} />
                </label>
              </div>
            ) : (
              <div className="device-track-grid">
                {deviceTracks.map((track, index) => (
                  <button
                    className={`music-track-card${activeTrack?.url === track.url ? " active" : ""}`}
                    key={track.url}
                    onClick={() => playTrack(track)}
                  >
                    <span className="music-cover device-cover">
                      {activeTrack?.url === track.url ? <Volume2 size={21} /> : <Play size={21} />}
                    </span>
                    <span className="music-track-copy">
                      <strong>{track.title}</strong>
                      <small>{track.artist}</small>
                    </span>
                    <span className="track-index">{String(index + 1).padStart(2, "0")}</span>
                  </button>
                ))}
              </div>
            )}
          </section>
        ) : (
          <section className="online-music">
            <div className="online-toolbar">
              <label className="search-field">
                <Search size={15} />
                <input
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search music"
                />
              </label>
              <div className="web-search-actions">
                <button onClick={() => openWebSearch("YouTube")}>Search YouTube</button>
                <button onClick={() => openWebSearch("SoundCloud")}>Search SoundCloud</button>
              </div>
            </div>
            <p className="online-notice">Online playback requires an internet connection.</p>
            <div className="online-track-grid">
              {filteredOnlineTracks.map((track) => (
                <article className={`music-track-card${activeTrack?.url === track.url ? " active" : ""}`} key={track.url}>
                  <button className="online-card-main" onClick={() => playTrack(track)}>
                    <span className={`music-cover online-cover ${track.accent}`}>
                      {activeTrack?.url === track.url ? <Volume2 size={21} /> : <Play size={21} />}
                    </span>
                    <span className="music-track-copy">
                      <strong>{track.title}</strong>
                      <small>{track.artist} · {track.duration}</small>
                    </span>
                  </button>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeTrack && (
          <div className="music-player">
            <span className="now-playing-cover"><Music2 size={17} /></span>
            <div className="now-playing-copy">
              <span>NOW PLAYING</span>
              <strong>{activeTrack.title}</strong>
            </div>
            <audio ref={audioRef} src={activeTrack.url} controls />
          </div>
        )}
      </main>
    </>
  );
}

function ChatPage() {
  const [conversations, setConversations] = useState(() =>
    readStoredValue("tuesday-conversations", [
      {
        id: "welcome",
        title: "New conversation",
        updatedAt: new Date().toISOString(),
        messages: [
          {
            role: "assistant",
            content: "Good to see you. What would you like to think through today?",
          },
        ],
      },
    ]),
  );
  const [activeId, setActiveId] = useState(null);
  const [draft, setDraft] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [pendingConversationId, setPendingConversationId] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (!activeId && conversations.length > 0) setActiveId(conversations[0].id);
  }, [activeId, conversations]);

  useEffect(() => {
    try {
      window.localStorage.setItem("tuesday-conversations", JSON.stringify(conversations));
    } catch (error) {
      console.warn("Unable to save conversations.", error);
    }
  }, [conversations]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [conversations, isThinking, activeId]);

  const activeConversation =
    conversations.find((conversation) => conversation.id === activeId) ||
    conversations[0] ||
    null;

  const createConversation = () => {
    const conversation = {
      id: `${Date.now()}`,
      title: "New conversation",
      updatedAt: new Date().toISOString(),
      messages: [
        {
          role: "assistant",
          content: "Good to see you. What would you like to think through today?",
        },
      ],
    };
    setConversations((previous) => [conversation, ...previous]);
    setActiveId(conversation.id);
  };

  const deleteConversation = (id) => {
    setConversations((previous) => {
      const remaining = previous.filter((conversation) => conversation.id !== id);
      if (activeId === id) setActiveId(remaining[0]?.id || null);
      return remaining;
    });
  };

  const generateReply = (message) => {
    const text = message.toLowerCase();
    if (/your name|who are you|introduce yourself|what are you/.test(text)) {
      return "I’m Tuesday, a personal workspace assistant. I can help you plan the day, shape ideas, organize notes, and keep small goals manageable.";
    }
    if (/plan|goal|task|todo|schedule/.test(text)) {
      return "Let’s make it manageable. Pick the smallest useful next action, give it a clear time block, and stop once that action is complete. What outcome are you trying to reach?";
    }
    if (/stress|anxious|worried|overwhelmed|tired/.test(text)) {
      return "That sounds heavy. We can slow it down: name what is in your control, choose one tiny next step, and postpone everything that can wait. What feels most urgent right now?";
    }
    if (/idea|brainstorm|creative|create/.test(text)) {
      return "There may be a few good directions here. We could start with a simple list of possibilities, remove the impractical ones, and develop the strongest two. What constraints should guide the idea?";
    }
    if (/music|listen|song|playlist/.test(text)) {
      return "Tuesday’s Music Studio can hold local uploads or help you search YouTube and SoundCloud online. Tell me the mood you want, and I can suggest a listening direction.";
    }
    if (/note|write|journal/.test(text)) {
      return "A useful note can begin with three parts: the question, the current facts, and the next step. Try writing without editing for a minute, then we can shape it together.";
    }
    if (/hello|hi|hey/.test(text)) {
      return "Hello. I’m here to help you think, plan, write, or work through an idea. What’s on your mind?";
    }
    if (/thank/.test(text)) {
      return "You’re welcome. If you want, we can keep refining it or turn the next step into a task.";
    }
    return "Let’s break that down. What would a clear, realistic outcome look like for you, and what is the first step that would make progress?";
  };

  const sendMessage = (event) => {
    event.preventDefault();
    const message = draft.trim();
    if (
      !message ||
      !activeConversation ||
      pendingConversationId !== null
    ) return;

    const conversationId = activeConversation.id;
    setDraft("");
    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === conversationId
          ? {
              ...conversation,
              title:
                conversation.title === "New conversation"
                  ? message.slice(0, 34)
                  : conversation.title,
              updatedAt: new Date().toISOString(),
              messages: [
                ...conversation.messages,
                { role: "user", content: message },
              ],
            }
          : conversation,
      ),
    );
    setIsThinking(true);
    setPendingConversationId(conversationId);
    window.setTimeout(() => {
      setConversations((previous) =>
        previous.map((conversation) =>
          conversation.id === conversationId
            ? {
                ...conversation,
                updatedAt: new Date().toISOString(),
                messages: [
                  ...conversation.messages,
                  { role: "assistant", content: generateReply(message) },
                ],
              }
            : conversation,
        ),
      );
      setIsThinking(false);
      setPendingConversationId(null);
    }, 650);
  };

  const suggestions = [
    "Help me plan today",
    "I have too many ideas",
    "Make this feel manageable",
  ];

  return (
    <>
      <header className="topbar">
        <div className="breadcrumb"><span>Workspace</span><ChevronRight size={14} /><strong>Tuesday Chat</strong></div>
      </header>
      <main className="main-content workspace-page chat-page">
        <section className="chat-layout">
          <aside className="conversation-panel">
            <button className="new-conversation-button" onClick={createConversation}>
              <Plus size={15} /> New conversation
            </button>
            <div className="conversation-list">
              {conversations.map((conversation) => (
                <div
                  className={`conversation-item${activeId === conversation.id ? " active" : ""}`}
                  key={conversation.id}
                >
                  <button
                    className="conversation-open"
                    onClick={() => setActiveId(conversation.id)}
                  >
                    <MessageCircle size={14} />
                    <span>{conversation.title}</span>
                  </button>
                  <button
                    className="conversation-delete"
                    onClick={() => deleteConversation(conversation.id)}
                    aria-label={`Delete ${conversation.title}`}
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))}
            </div>
          </aside>

          <section className="conversation">
            {activeConversation ? (
              <>
                <div className="conversation-heading">
                  <span className="assistant-avatar">T</span>
                  <div>
                    <strong>Tuesday</strong>
                    <span><span className="live-dot" /> Ready to listen</span>
                  </div>
                </div>
                <div className="messages" aria-live="polite">
                  {activeConversation.messages.map((message, index) => (
                    <div
                      className={`message-row ${message.role}`}
                      key={`${message.role}-${index}`}
                    >
                      {message.role === "assistant" && (
                        <span className="message-avatar">T</span>
                      )}
                      <div className="message-bubble">{message.content}</div>
                    </div>
                  ))}
                  {isThinking && pendingConversationId === activeConversation.id && (
                    <div className="message-row assistant">
                      <span className="message-avatar">T</span>
                      <div className="typing-bubble" aria-label="Tuesday is typing">
                        <span /><span /><span />
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
                {activeConversation.messages.length === 1 && (
                  <div className="chat-suggestions">
                    {suggestions.map((suggestion) => (
                      <button
                        key={suggestion}
                        onClick={() => setDraft(suggestion)}
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
                <form className="chat-composer" onSubmit={sendMessage}>
                  <textarea
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && !event.shiftKey) {
                        event.preventDefault();
                        sendMessage(event);
                      }
                    }}
                    placeholder="Write to Tuesday..."
                    aria-label="Chat message"
                    rows={1}
                  />
                  <button
                    type="submit"
                    aria-label="Send message"
                    disabled={
                      !draft.trim() ||
                      pendingConversationId !== null
                    }
                  >
                    <ArrowUpRight size={17} />
                  </button>
                </form>
              </>
            ) : (
              <div className="chat-empty">
                <MessageCircle size={24} />
                <h2>Start a conversation.</h2>
                <button className="chat-cta" onClick={createConversation}>
                  New conversation <Plus size={15} />
                </button>
              </div>
            )}
          </section>
        </section>
      </main>
    </>
  );
}

function NotesPage() {
  const [notes, setNotes] = useState(() =>
    readStoredValue("tuesday-notes", []),
  );
  const [selectedId, setSelectedId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    try {
      window.localStorage.setItem("tuesday-notes", JSON.stringify(notes));
    } catch (error) {
      console.warn("Unable to save notes.", error);
    }
  }, [notes]);

  useEffect(() => {
    if (!selectedId && notes.length > 0) setSelectedId(notes[0].id);
  }, [notes, selectedId]);

  const createNote = () => {
    const now = new Date();
    const note = {
      id: `${Date.now()}`,
      title: "Untitled note",
      content: "",
      updatedAt: now.toISOString(),
    };
    setNotes((previous) => [note, ...previous]);
    setSelectedId(note.id);
  };

  const updateSelectedNote = (field, value) => {
    setNotes((previous) =>
      previous.map((note) =>
        note.id === selectedId
          ? { ...note, [field]: value, updatedAt: new Date().toISOString() }
          : note,
      ),
    );
  };

  const deleteNote = (id) => {
    setNotes((previous) => {
      const remaining = previous.filter((note) => note.id !== id);
      if (selectedId === id) setSelectedId(remaining[0]?.id || null);
      return remaining;
    });
  };

  const filteredNotes = notes.filter((note) => {
    const query = searchQuery.trim().toLowerCase();
    return (
      !query ||
      note.title.toLowerCase().includes(query) ||
      note.content.toLowerCase().includes(query)
    );
  });
  const selectedNote = notes.find((note) => note.id === selectedId) || null;

  const formatNoteDate = (isoDate) =>
    new Intl.DateTimeFormat("en", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(isoDate));

  return (
    <>
      <header className="topbar">
        <div className="breadcrumb"><span>Workspace</span><ChevronRight size={14} /><strong>Notes</strong></div>
      </header>
      <main className="main-content workspace-page">
        <section className="workspace-heading notes-heading">
          <div>
            <div className="welcome-kicker"><span className="live-dot" />A PLACE FOR YOUR IDEAS</div>
            <h1>Notes<span className="greeting-dot">.</span></h1>
            <p className="welcome-subtitle">Capture a thought before it passes.</p>
          </div>
          <button className="new-note-button" onClick={createNote}><Plus size={16} />New note</button>
        </section>

        <section className="notes-layout">
          <aside className="notes-list-panel">
            <label className="search-field notes-search">
              <Search size={15} />
              <input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search notes"
              />
            </label>
            <div className="notes-list">
              {filteredNotes.length === 0 ? (
                <div className="small-empty">
                  {notes.length === 0 ? "No notes yet." : "No notes match your search."}
                </div>
              ) : filteredNotes.map((note) => (
                <button
                  className={`note-list-item${selectedId === note.id ? " active" : ""}`}
                  key={note.id}
                  onClick={() => setSelectedId(note.id)}
                >
                  <strong>{note.title || "Untitled note"}</strong>
                  <p>{note.content || "Empty note"}</p>
                  <span>{formatNoteDate(note.updatedAt)}</span>
                </button>
              ))}
            </div>
          </aside>

          <div className="note-editor">
            {selectedNote ? (
              <>
                <div className="note-editor-bar">
                  <span>Saved locally</span>
                  <button
                    className="icon-button"
                    onClick={() => deleteNote(selectedNote.id)}
                    aria-label={`Delete ${selectedNote.title}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <input
                  className="note-title-input"
                  value={selectedNote.title}
                  onChange={(event) => updateSelectedNote("title", event.target.value)}
                  placeholder="Note title"
                  aria-label="Note title"
                />
                <textarea
                  className="note-content-input"
                  value={selectedNote.content}
                  onChange={(event) => updateSelectedNote("content", event.target.value)}
                  placeholder="Start writing..."
                  aria-label="Note content"
                />
              </>
            ) : (
              <div className="note-editor-empty">
                <span className="empty-orb"><NotebookPen size={21} /></span>
                <h2>A clear page.</h2>
                <p>Create a note and it will stay here on this device.</p>
                <button className="chat-cta" onClick={createNote}>Create a note <Plus size={15} /></button>
              </div>
            )}
          </div>
        </section>
      </main>
    </>
  );
}

function InformationPage({ page, onNavigate }) {
  const isAbout = page === "About";
  return (
    <>
      <header className="topbar">
        <div className="breadcrumb"><span>Workspace</span><ChevronRight size={14} /><strong>{isAbout ? "About Tuesday" : page}</strong></div>
      </header>
      <main className="main-content information-main">
        <section className="information-card">
          <div className="information-logo"><img src="/TUESDAY.ico" alt="Tuesday AI logo" /></div>
          <span className="welcome-kicker">{isAbout ? "A PERSONAL AI WORKSPACE" : "ON THE HORIZON"}</span>
          <h1>{isAbout ? <>Meet <span>Tuesday AI.</span></> : <>{page}<span>.</span></>}</h1>
          {isAbout ? (
            <>
              <p>Tuesday AI is a personal intelligence workspace built to bring your conversations, ideas, and everyday tools together in one calm, considered space.</p>
              <div className="about-tagline">“Your world. Your intelligence. Your Tuesday.”</div>
              <div className="about-meta"><span>TRUSTED AI ASSISTANCY</span><span>MADE WITH CARE</span></div>
            </>
          ) : (
            <>
              <p>This part of Tuesday is still taking shape. It will arrive in a future phase of the project.</p>
              <button className="chat-cta return-home" onClick={() => onNavigate("Home")}>Back to your space <ArrowUpRight size={15} /></button>
            </>
          )}
        </section>
      </main>
    </>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState("Home");
  const [theme, setTheme] = useState(getInitialTheme);
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem("tuesday-theme", theme);
    } catch (error) {
      console.warn("Unable to save the selected theme.", error);
    }
  }, [theme]);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowIntro(false), 2300);
    return () => window.clearTimeout(timer);
  }, []);

  const navigate = (page) => setActivePage(page);

  return (
    <div className="app-shell">
      {showIntro && <IntroAnimation />}
      <Sidebar activePage={activePage} onNavigate={navigate} />
      <div className="app-main">
        {activePage === "Home" ? (
          <Dashboard
            onNavigate={navigate}
            theme={theme}
            onToggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")}
          />
        ) : activePage === "Tasks" ? (
          <TasksPage />
        ) : activePage === "Music Studio" ? (
          <MusicPage />
        ) : activePage === "Tuesday Chat" ? (
          <ChatPage />
        ) : activePage === "Notes" ? (
          <NotesPage />
        ) : (
          <InformationPage page={activePage} onNavigate={navigate} />
        )}
      </div>
    </div>
  );
}
