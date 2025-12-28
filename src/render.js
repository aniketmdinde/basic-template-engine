export function render(template, data = {}, helpers = {}) {
    return template.replace(/{{\s*([^}]+)\s*}}/g, (_, str) => {
        const parts = str.split("|").map(s => s.trim());

        let value = (data[parts[0]] !== undefined) ? String(data[parts[0]]) : "";

        for(let i=1; i<parts.length; i++) {
            const helper = helpers[parts[i]] || ((v) => v);
            value = String(helper(value) ?? "");
        }
    
        return value;
    });
}

/*
    In regex /g means global search, matches for all occurences
    So we use a callback in order to iterate for each match case
    replace(regex, callback fn)

    the callback fn has the foll args:
    (match, key, offset, string)
    
    match - matcheded text string
    key - nth occurence of the matched text (group)
    offset - index where match starts
    string - original string
*/
  