export function CheckHeading(str) {
        return /^(\*)(\*)(.*)\*$/.test(str)

    }

    export function ReplaceCheckHeading(str) {
        return str.replace (/^(\*)(\*)|(\*)$/g, '')

    }

 export function RreplaceCheckHeading(str) {
  return str.replace(/^\*\*(.*?)\*\*$/, '');
}
