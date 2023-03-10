const removeNonPrintableCharacters = function(str, replaceMode = false) {
  // Doc: https://github.com/area17/a17-behaviors/wiki/removeNonPrintableCharacters

  if (typeof str === 'string') {
    if (replaceMode) {
      return str.replace(/[^\P{C}]/ugm, '').replace(/ /ugm, ' ');
    } else {
      return str.replace(/\p{C}/ugm, '').replace(/ /ugm, '');
    }
  } else {
    console.log('Warning - removeNonPrintableCharacters - no string passed');
    return '';
  }
}

export default removeNonPrintableCharacters;
