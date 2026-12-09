function v213Icon(k) {
  return (
    {
      personal: "♙",
      work: "▣",
      salary: "₹",
      partner_ledger: "▤",
      books: "▥",
      box: "◇",
      collection: "◉",
      referral: "↗",
      relief: "♡",
      assets: "⌂",
      bank: "▦",
    }[k] || "•"
  );
}
function v213ProofHtml(p) {
  return (
    (p.proofs || [])
      .map(
        (a) =>
          '<div class="v213proof"><a download="' +
          esc(a.name) +
          '" href="' +
          esc(a.data) +
          '">' +
          esc(a.name) +
          "</a>" +
          (/^data:image\/(png|jpeg|gif|webp);/i.test(a.data)
            ? '<div><img style="max-width:240px;max-height:320px" src="' +
              esc(a.data) +
              '"></div>'
            : /^data:application\/pdf;/i.test(a.data)
              ? '<div><object type="application/pdf" data="' +
                esc(a.data) +
                '" width="240" height="320">PDF attachment</object></div>'
              : "") +
          "</div>",
      )
      .join("") || "—"
  );
}
document.addEventListener("click", (e) => {
  if (!e.target.closest("#v213Pin")) return;
  const p = state.profiles.find(
    (x) => String(x.id) === String(state.profileUi.selectedProfileId),
  );
  if (!p) return;
  const d = document.createElement("dialog");
  d.style.cssText =
    "max-width:90vw;width:420px;max-height:85vh;overflow:auto;border:1px solid #cbd5e1;border-radius:12px;padding:16px";
  document.body.append(d);
  function draw() {
    d.innerHTML =
      '<h3>Proof Documents</h3><input type="file" multiple accept="image/png,image/jpeg,image/webp,image/gif,application/pdf"><div>' +
      (p.proofs || [])
        .map(
          (a, i) =>
            "<div>" +
            v213ProofHtml({ proofs: [a] }) +
            '<button data-remove="' +
            i +
            '">Remove</button></div>',
        )
        .join("") +
      "</div><button data-close>Close</button>";
    d.querySelector("input").onchange = async (ev) => {
      for (const f of ev.target.files) {
        if (!/^(image\/(png|jpeg|webp|gif)|application\/pdf)$/.test(f.type))
          continue;
        try {
          const data = await new Promise((ok, no) => {
            const r = new FileReader();
            r.onload = () => ok(r.result);
            r.onerror = no;
            r.readAsDataURL(f);
          });
          const old = p.proofs || [];
          p.proofs = [...old, { name: f.name, data }];
          saveState();
          const saved = JSON.parse(
            cmStorage.getItem(STORAGE_KEY) || "{}",
          ).profiles?.find((x) => String(x.id) === String(p.id));
          if (saved?.proofs?.length !== p.proofs.length) {
            p.proofs = old;
            showToast(
              "Storage full or profile not saved. Save profile first or use smaller files.",
            );
            break;
          }
        } catch (err) {
          showToast("Unable to save attachment");
        }
      }
      draw();
    };
    d.querySelectorAll("[data-remove]").forEach(
      (b) =>
        (b.onclick = () => {
          if (confirm("Remove proof?")) {
            p.proofs.splice(+b.dataset.remove, 1);
            saveState();
            draw();
          }
        }),
    );
    d.querySelector("[data-close]").onclick = () => d.close();
  }
  d.onclose = () => {
    d.remove();
    renderView();
  };
  draw();
  d.showModal();
});
