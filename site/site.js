// The site workflow adds this file to the play page and the video page. It puts a Video link in the play
// page's stamp, next to Report, and shows a red banner on both pages when the newest build failed.
// On both pages it adds the video's download links and says which build the video shows and whether the
// game page runs that build (status.json: good is the game's build, video the video's).
const VIDEO_MINUTES = 110; // video.yml at 1280x720 (about 1.1 s a frame): from the page deploy to the video deploy
const short = (sha) => (sha ?? '?').slice(0, 7);
const when = (t) => new Date(t).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });

// The download links, and the build line in full and in short (for the play page's stamp).
function videoParts(s) {
  const v = s.video;
  const g = s.good;
  // video.json from before the 360p copy names no files: the one video.mp4.
  const links = (v.files ?? [{ file: 'video.mp4' }]).map((f) => {
    const a = document.createElement('a');
    const res = f.height ? `${f.height}p` : '';
    a.href = f.file;
    a.download = `world-above-${short(v.shell)}-${short(v.horizon)}${res ? `-${res}` : ''}.mp4`;
    a.textContent = `Download video${res ? ` ${res}` : ''}${f.bytes ? ` (${Math.round(f.bytes / 1048576)} MB)` : ''}`;
    return a;
  });
  const build = `shell ${short(v.shell)}, Horizon ${short(v.horizon)}, recorded ${when(v.built)}`;
  if (v.shell === g.shell && v.horizon === g.horizon) {
    return { links, full: `The video shows the build the game runs (${build}).`, brief: 'Video: this build' };
  }
  const left = Math.round(VIDEO_MINUTES - (Date.now() - Date.parse(g.built)) / 60000);
  const next = left > 0 ? `about ${left} minutes` : 'late';
  return {
    links,
    full: `The video is from an earlier build (${build}). The game runs a newer build (shell ${short(g.shell)}, Horizon ${short(g.horizon)}). Its video: ${
      left > 0 ? `in ${next}` : 'late, see https://github.com/Dacode45/world-above-play/actions'
    }.`,
    brief: `Video: earlier build; new one ${left > 0 ? `in ${next}` : 'late'}`,
  };
}

addEventListener('load', async () => {
  const onVideoPage = location.pathname.endsWith('video.html');
  const report = [...document.querySelectorAll('a')].find((a) => a.textContent === 'Report');
  if (!onVideoPage) {
    const link = document.createElement('a');
    link.textContent = 'Video';
    link.href = 'video.html';
    if (report) {
      link.style.cssText = report.style.cssText;
      report.before(link);
    } else {
      link.style.cssText = 'position:fixed;top:8px;left:8px;z-index:20;color:#fff;font:12px system-ui,sans-serif';
      document.body.append(link);
    }
  }
  const s = await (await fetch('status.json', { cache: 'no-store' })).json();
  if (s.video && s.good) {
    const { links, full, brief } = videoParts(s);
    if (onVideoPage) {
      const line = document.createElement('p');
      line.textContent = full;
      for (const a of links) a.style.marginRight = '1em';
      document.getElementById('download').append(...links, line);
    } else if (report) {
      const note = document.createElement('span');
      note.textContent = brief;
      note.title = full;
      note.style.cssText = 'flex-basis:100%;text-align:right';
      for (const a of links) a.style.cssText = report.style.cssText;
      report.after(...links, note);
    }
  }
  if (s.ok !== false) return;
  const banner = document.createElement('div');
  banner.textContent = `The newest build failed at the ${s.step} step (shell ${short(s.shell)}, Horizon ${short(s.horizon)}). You see the last good build (shell ${short(s.good?.shell)}, Horizon ${short(s.good?.horizon)}).`;
  banner.style.cssText = 'padding:6px 10px;background:#c62828;color:#fff;font:600 12px/1.4 system-ui,sans-serif';
  if (onVideoPage) document.body.prepend(banner);
  else {
    banner.style.cssText += ';position:fixed;top:0;left:0;z-index:20;max-width:min(60vw,520px)';
    document.body.append(banner);
  }
});
