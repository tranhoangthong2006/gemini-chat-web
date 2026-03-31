async function send() {
    const message = document.getElementById("input").value.trim();
    const result = document.getElementById("result");
  
    if (!message) {
      result.innerText = "Vui lòng nhập nội dung";
      return;
    }
  
    result.innerText = "Đang xử lý...";
  
    try {
      const res = await fetch("http://localhost:3000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message })
      });
  
      const data = await res.json();
      console.log("DATA:", data);
  
      if (!res.ok) {
        result.innerText = `${data.error || "Có lỗi xảy ra"}\n${data.detail || ""}`;
        return;
      }
  
      result.innerText = data.reply || "Không có phản hồi";
    } catch (error) {
      console.error("Fetch error:", error);
      result.innerText = "Không kết nối được backend";
    }
  }