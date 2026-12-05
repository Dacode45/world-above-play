// The site workflow adds this file to the play page and the video page. It puts a Video link in the play
// page's stamp, next to Report, and shows a red banner on both pages when the newest build failed.
addEventListener('load', async () => {
  const onVideoPage = location.pathname.endsWith('video.html');
  if (!onVideoPage) {
    const link = document.createElement('a');
    link.textContent = 'Video';
    link.href = 'video.html';
    const report = [...document.querySelectorAll('a')].find((a) => a.textContent === 'Report');
    if (report) {
      link.style.cssText = report.style.cssText;
      report.before(link);
    } else {
      link.style.cssText = 'position:fixed;top:8px;left:8px;z-index:20;color:#fff;font:12px system-ui,sans-serif';
      document.body.append(link);
    }
  }
  const s = await (await fetch('status.json', { cache: 'no-store' })).json();
  if (s.ok !== false) return;
  const short = (sha) => (sha ?? '?').slice(0, 7);
  const banner = document.createElement('div');
  banner.textContent = `The newest build failed at the ${s.step} step (shell ${short(s.shell)}, Horizon ${short(s.horizon)}). You see the last good build (shell ${short(s.good?.shell)}, Horizon ${short(s.good?.horizon)}).`;
  banner.style.cssText = 'padding:6px 10px;background:#c62828;color:#fff;font:600 12px/1.4 system-ui,sans-serif';
  if (onVideoPage) document.body.prepend(banner);
  else {
    banner.style.cssText += ';position:fixed;top:0;left:0;z-index:20;max-width:min(60vw,520px)';
    document.body.append(banner);
  }
});
