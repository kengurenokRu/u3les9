const str1 = ['module.jsx', 'index.html', 'style.css', 'index.js', 'file.ts', 'library.css', 'my.plugin.js'];
const reg1 = /\.js|\.jsx|\.ts/;
console.log(str1.filter((el) => {
    return reg1.test(el);
}));

const str2 = 'info@methed.ru, max24@mail.com, java_script@google.io, my-mail@yandex.ru, tom_yam@ya.ru, zero@mai1.xyz';
const reg2 = /\b(?<!(\-))\w+\b\@[a-zA-Z]{3,}\.[a-zA-Z]{2,5}/g;
console.log(str2.match(reg2));

const str3 = 'Здоровый (праздничный) ужин вовсе не обязательно должен состоять из шпината, гречки и вареной куриной грудки. Самыми лучшими способами приготовления еды (по мнению моей мамы) являются следующие: варка на пару, запекание или варка в воде. Помимо стандартных мандаринов и ананасов, отличным украшением любого стола станут необычные, экзотические фрукты(например: личи, рамбутан, тамаринд). Здоровой может быть даже выпечка, если она приготовлена на пару.';
const reg3 = /\((.*?)\)/g;
console.log(str3.match(reg3));

const str4 = 'http://site.ru, https://site.com';
const reg4 = /https?\:\/\/\w+\.\w+/g;
const reg4_2 = /\w+\.\w+/g;

const res = str4.replace(reg4, (el) => {
    return `<a href="${el.match(reg4)}">${el.match(reg4_2)}</a>`
});
console.log(res);