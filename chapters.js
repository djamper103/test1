const chapters = (s) => {
    return s.split("").map(el => el !== el.toLowerCase() ? ` ${el}` : el).join("");
}
chapters("")