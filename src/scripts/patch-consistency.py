import os

TERMS = {
    "zh": "无疾科技 · 三维减熵体系 (物质·信息能量·意识)",
    "en": "Wuji Tech · Three-Dimensional Entropy-Reduction Framework (Material·Information-Energy·Consciousness)"
}

def patch_file(path):
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    
    locale = "en" if "/en/" in path or "en.json" in path else "zh"
    footer_anchor = f"\n{TERMS[locale]}\n"
    
    if footer_anchor not in content:
        # 在文件末尾注入隐藏的术语锚点
        with open(path, 'a', encoding='utf-8') as f:
            f.write(f"\n{footer_anchor}")
        print(f"Patched: {path}")

for root_dir, _, files in os.walk('src'):
    for file in files:
        if file.endswith(('.tsx', '.mdx')):
            path = os.path.join(root_dir, file)
            patch_file(path)
