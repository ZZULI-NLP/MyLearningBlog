# 本地使用 SSH 连接 GitHub 操作指南

通过配置 SSH 密钥，可以在推送或拉取代码时免去每次输入账号密码的麻烦，同时提升连接安全性。

## 1. 检查本地是否已有 SSH 密钥

打开终端（Windows 可使用 Git Bash 或 PowerShell），查看 `~/.ssh` 目录下是否已存在密钥文件：

```bash
ls -al ~/.ssh
```

* 如果列表中已存在 `id_ed25519.pub` 或 `id_rsa.pub`，可直接跳至 **第 4 步**。
* 如果不存在，请继续执行 **第 2 步** 生成新密钥。

---

## 2. 生成新的 SSH 密钥

推荐使用更安全的 `ed25519` 算法（请将邮箱替换为你的 GitHub 注册邮箱）：

```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

> **提示**：如果系统较旧不支持 `ed25519`，可改用 RSA 算法：
> ```bash
> ssh-keygen -t rsa -b 4096 -C "your_email@example.com"
> ```

执行命令后按提示操作：
1. **保存路径**：直接按回车，使用默认路径（`~/.ssh/id_ed25519`）。
2. **设置密码（Passphrase）**：可输入密码增强安全性，也可直接按两次回车留空。

---

## 3. 将私钥添加到 ssh-agent

启动 `ssh-agent` 并在后台运行：

```bash
eval "$(ssh-agent -s)"
```

将刚生成的私钥添加到 `ssh-agent` 中管理：

```bash
ssh-add ~/.ssh/id_ed25519
```

> **macOS 用户自动加载配置**：若希望重启后自动加载密钥，可在 `~/.ssh/config` 文件中添加以下内容，并执行 `ssh-add --apple-use-keychain ~/.ssh/id_ed25519`：
> ```text
> Host github.com
>   AddKeysToAgent yes
>   UseKeychain yes
>   IdentityFile ~/.ssh/id_ed25519
> ```

---

## 4. 复制 SSH 公钥

查看公钥内容（注意是 `.pub` 结尾的文件）并手动复制：

```bash
cat ~/.ssh/id_ed25519.pub
```

或根据操作系统直接使用命令复制到剪贴板：

| 操作系统 | 复制命令 |
| :--- | :--- |
| **macOS** | `pbcopy < ~/.ssh/id_ed25519.pub` |
| **Windows (Git Bash)** | `clip < ~/.ssh/id_ed25519.pub` |
| **Linux** | `xclip -selection clipboard < ~/.ssh/id_ed25519.pub` |

---

## 5. 将公钥添加到 GitHub

1. 登录 [GitHub](https://github.com/)，点击右上角头像，进入 **Settings**。
2. 在左侧菜单中选择 **SSH and GPG keys**。
3. 点击 **New SSH key**（或 **Add SSH key**）。
4. 填写以下信息：
   * **Title**：自定义名称（例如 `My MacBook` 或 `Work PC`）。
   * **Key type**：保持默认的 `Authentication Key`。
   * **Key**：粘贴第 4 步复制的完整公钥内容。
5. 点击 **Add SSH key** 并完成身份验证。

---

## 6. 测试 SSH 连接

在终端运行以下命令测试是否连通：

```bash
ssh -T git@github.com
```

首次连接会提示确认主机指纹，输入 `yes` 并回车。若看到以下输出，说明配置成功：

```text
Hi <你的用户名>! You've successfully authenticated, but GitHub does not provide shell access.
例：Hi ZZULI-NLP! You've successfully authenticated, but GitHub does not provide shell access.
```

---

## 7. 使用 SSH 操作仓库

### 克隆新仓库
在 GitHub 仓库页面切换至 **SSH** 标签页，复制地址并克隆：

```bash
git clone git@github.com:用户名/仓库名.git
```

### 将已有仓库从 HTTPS 切换为 SSH
在本地仓库目录下执行：

```bash
# 1. 查看当前远程地址
git remote -v

# 2. 修改为 SSH 地址
git remote set-url origin git@github.com:用户名/仓库名.git
```

---

## 8. 常见问题排查

### 报错：`ssh: connect to host github.com port 22: Connection refused`

**原因**：当前网络环境（常见于校园网、公司内网或代理环境）屏蔽了默认的 SSH 22 端口。

**解决方法**：改用 GitHub 官方支持的 443 端口（域名为 `ssh.github.com`）。

1. 测试 443 端口是否可用：
   ```bash
   ssh -T -p 443 git@ssh.github.com
   ```
   若返回 `Hi <你的用户名>! You've successfully authenticated...`，说明 443 端口畅通。

2. 配置 `~/.ssh/config` 让 Git 自动走 443 端口：
   ```bash
   nano ~/.ssh/config
   ```
   添加以下内容并保存：
   ```text
   Host github.com
     Hostname ssh.github.com
     Port 443
     User git
   ```
   *(若私钥为自定义文件名，额外添加一行 `IdentityFile ~/.ssh/你的私钥文件名`)*

3. 修正配置文件权限（Linux / WSL / macOS）：
   ```bash
   chmod 600 ~/.ssh/config
   ```

4. 重新运行 `ssh -T git@github.com` 验证，成功后即可正常使用 `git clone` 和 `git push`。