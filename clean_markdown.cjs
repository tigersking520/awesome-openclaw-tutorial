const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(function(file) {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) { 
            results = results.concat(walk(file));
        } else if (file.endsWith('.md') || file.endsWith('.mdx')) {
            results.push(file);
        }
    });
    return results;
}

const docsPath = path.join(__dirname, 'src/content/docs');
const files = walk(docsPath);

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let originalContent = content;

    // 1. 删除纸质书广告
    content = content.replace(/> 📖 \*\*纸质书《OpenClaw超级个体实操手册》.*?(?:\r?\n|$)/g, '');
    
    // 2. 删除“在线阅读”及其下面跟的 2 行
    // 形式可能是 "## 🌐 在线阅读\n📖 **想在线阅读此章？**\n[🔗 在线阅读：..." 或带有 ~~ 的情况
    content = content.replace(/## (?:~~)?🌐 在线阅读(?:~~)?\r?\n+(?:~~)?📖 \*\*想在线阅读.*?(?:~~)?\r?\n+(?:~~)?\[🔗 在线阅读.*?\].*?(?:~~)?(?:\r?\n|$)/g, '');
    
    // 额外清理可能零散的“在线阅读”行
    const lines = content.split('\n');
    const filteredLines = lines.filter(line => {
        // 3. 删除关于 maynorai 的任何链接（x, youtube, github 等）
        // 如果一行包含了这些平台并且不是图片域名
        if (line.match(/x\.com|twitter\.com|youtube\.com\/@|github\.com\/maynorai|github\.com\/xianyu110/i)) {
            return false; 
        }
        return true;
    });
    content = filteredLines.join('\n');

    // 4. 修复10-15章节里的标题和“本章节内容”部分的删除线
    const fileName = path.basename(file);
    if (/^(10|11|12|13|14|15)-.*\.mdx?$/.test(fileName)) {
        // 匹配和移除包围整个文本的 ~~
        // 例如 ~~**4. tube-cog - YouTube内内容创作**~~ 变成 **4. tube-cog - YouTube内内容创作**
        // 例如 ## ~~🌐 在线阅读~~ (虽然上面已经删了，这里也能去掉其他残余的)
        content = content.replace(/~~(.*?)~~/g, '$1');
    }

    // 保存回文件
    if (content !== originalContent) {
        fs.writeFileSync(file, content, 'utf8');
        console.log(`Cleaned: ${file.replace(__dirname, '')}`);
    }
});
console.log('Cleanup complete!');
