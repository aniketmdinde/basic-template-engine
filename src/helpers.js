export const helpers = {
    uppercase: (v) => v.toUpperCase(),
    lowercase: (v) => v.toLowerCase(),
    camelCase: (v) => {
        return v.split(/[-_ ]+/).map((word, index) => {
            if (index === 0) {
                return word.toLowerCase();
              }

              return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
        }).join('');
    }
}