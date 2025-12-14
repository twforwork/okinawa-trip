document.addEventListener("DOMContentLoaded", () => {
  const hint = document.createElement("div");
  hint.innerText = "⬅ 左右滑動查看行程 ➡";
  hint.style.textAlign = "center";
  hint.style.color = "#666";
  hint.style.padding = "8px";
  document.body.prepend(hint);
});
