// ==UserScript==
// @name         Rumine Quote Online List
// @version      1.1
// @description  Скрипт для цитирования списка онлайна одной кнопкой
// @author       Sab [https://ru-minecraft.ru/user/Sab/]
// @match        https://ru-minecraft.ru/forum/showtopic-*
// @icon         https://www.google.com/s2/favicons?domain=ru-minecraft.ru
// @updateURL    https://raw.githubusercontent.com/Uwuewsky/RumineScripts/refs/heads/master/quote-online-list.user.js
// @downloadURL  https://raw.githubusercontent.com/Uwuewsky/RumineScripts/refs/heads/master/quote-online-list.user.js
// @grant        none
// ==/UserScript==


(function() {
const canvas = document.createElement("canvas").getContext("2d");
let text_area = document.getElementById("text_msg");

let online_list = document.body.querySelectorAll(".userClin > ul a");
let online_count_block = document.body.querySelector(".userClin > p");
let online_count = online_count_block.textContent;

let button = document.createElement("a");
button.textContent = "[Цитировать]";
button.style.marginLeft = "20px";
button.style.cursor = "pointer";
button.onclick = () => { quoteOnlineList() };
online_count_block.insertAdjacentElement("beforeend", button);

let button1 = document.createElement("a");
button1.textContent = "[Ссылки]";
button1.style.marginLeft = "20px";
button1.style.cursor = "pointer";
button1.onclick = () => { quoteOnlineList(true) };
online_count_block.insertAdjacentElement("beforeend", button1);

function quoteOnlineList(add_links=false) {
    let result = ""

    for (let user of online_list) {
	canvas.fillStyle = user.querySelector("span").style.color;
	let u_str = `[color=${canvas.fillStyle}]${user.textContent}[/color]`;

	if (user.querySelector("i")) {
	    u_str = `[i]${u_str}[/i]`;
	}

	if (add_links) {
	    u_str = `[url=${user.href}]${u_str}[/url]`;
	}

	result += u_str + ", "
    }

    text_area.value += `[quote=${online_count}][b]${result.slice(0, -2)}[/b][/quote]`
}
})();
