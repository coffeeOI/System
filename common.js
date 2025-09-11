// 通用工具函数库
// 使用全局变量方式，确保最大兼容性

// 全局命名空间
var Utils = Utils || {};

// 表单验证工具
Utils.FormValidator = {
    // 验证手机号
    isValidPhone: function(phone) {
        const reg = /^1[3-9]\d{9}$/;
        return reg.test(phone);
    },
    
    // 验证邮箱
    isValidEmail: function(email) {
        const reg = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        return reg.test(email);
    },
    
    // 验证身份证号
    isValidIdCard: function(idCard) {
        const reg = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/;
        return reg.test(idCard);
    },
    
    // 验证密码强度（至少8位，包含字母和数字）
    isValidPassword: function(password) {
        const reg = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
        return reg.test(password);
    },
    
    // 验证是否为正整数
    isValidPositiveInteger: function(value) {
        const reg = /^\d+$/;
        return reg.test(value) && parseInt(value) > 0;
    },
    
    // 验证是否为数字（包括小数）
    isValidNumber: function(value) {
        return !isNaN(parseFloat(value)) && isFinite(value);
    },
    
    // 验证字符串长度
    isValidLength: function(str, min, max) {
        return str.length >= min && str.length <= max;
    },
    
    // 验证URL
    isValidUrl: function(url) {
        try {
            new URL(url);
            return true;
        } catch (e) {
            return false;
        }
    },
    
    // 验证IP地址
    isValidIp: function(ip) {
        const reg = /^(25[0-5]|2[0-4]\d|[01]?\d\d?)\.(25[0-5]|2[0-4]\d|[01]?\d\d?)\.(25[0-5]|2[0-4]\d|[01]?\d\d?)\.(25[0-5]|2[0-4]\d|[01]?\d\d?)$/;
        return reg.test(ip);
    }
};

// 消息提示工具
Utils.Message = {
    // 成功消息
    success: function(message, duration) {
        duration = duration || 3000;
        this.show(message, 'success', duration);
    },
    
    // 错误消息
    error: function(message, duration) {
        duration = duration || 3000;
        this.show(message, 'error', duration);
    },
    
    // 警告消息
    warning: function(message, duration) {
        duration = duration || 3000;
        this.show(message, 'warning', duration);
    },
    
    // 信息消息
    info: function(message, duration) {
        duration = duration || 3000;
        this.show(message, 'info', duration);
    },
    
    // 显示消息
    show: function(message, type, duration) {
        // 创建消息元素
        var msgElement = document.createElement('div');
        msgElement.className = 'message-notification message-' + type;
        msgElement.innerText = message;
        
        // 设置样式
        msgElement.style.position = 'fixed';
        msgElement.style.top = '20px';
        msgElement.style.right = '20px';
        msgElement.style.padding = '12px 20px';
        msgElement.style.borderRadius = '4px';
        msgElement.style.color = '#fff';
        msgElement.style.fontSize = '14px';
        msgElement.style.zIndex = '10000';
        msgElement.style.boxShadow = '0 2px 8px rgba(0,0,0,0.15)';
        msgElement.style.opacity = '0';
        msgElement.style.transition = 'opacity 0.3s ease';
        
        // 根据类型设置背景色
        if (type === 'success') {
            msgElement.style.backgroundColor = '#52c41a';
        } else if (type === 'error') {
            msgElement.style.backgroundColor = '#ff4d4f';
        } else if (type === 'warning') {
            msgElement.style.backgroundColor = '#faad14';
        } else {
            msgElement.style.backgroundColor = '#1890ff';
        }
        
        // 添加到页面
        document.body.appendChild(msgElement);
        
        // 显示消息
        setTimeout(function() {
            msgElement.style.opacity = '1';
        }, 10);
        
        // 自动消失
        setTimeout(function() {
            msgElement.style.opacity = '0';
            setTimeout(function() {
                if (msgElement.parentNode) {
                    msgElement.parentNode.removeChild(msgElement);
                }
            }, 300);
        }, duration);
    }
};

// 确认对话框工具
Utils.ConfirmDialog = {
    // 显示确认对话框
    show: function(options) {
        options = options || {};
        var title = options.title || '确认操作';
        var content = options.content || '确定要执行此操作吗？';
        var onConfirm = options.onConfirm || function() {};
        var onCancel = options.onCancel || function() {};
        
        // 创建遮罩层
        var mask = document.createElement('div');
        mask.className = 'confirm-mask';
        mask.style.position = 'fixed';
        mask.style.top = '0';
        mask.style.left = '0';
        mask.style.width = '100%';
        mask.style.height = '100%';
        mask.style.backgroundColor = 'rgba(0,0,0,0.5)';
        mask.style.display = 'flex';
        mask.style.alignItems = 'center';
        mask.style.justifyContent = 'center';
        mask.style.zIndex = '10000';
        
        // 创建对话框
        var dialog = document.createElement('div');
        dialog.className = 'confirm-dialog';
        dialog.style.backgroundColor = '#fff';
        dialog.style.borderRadius = '4px';
        dialog.style.width = '400px';
        dialog.style.maxWidth = '90%';
        dialog.style.boxShadow = '0 2px 8px rgba(0,0,0,0.15)';
        
        // 创建标题
        var dialogTitle = document.createElement('div');
        dialogTitle.className = 'confirm-title';
        dialogTitle.innerText = title;
        dialogTitle.style.padding = '16px 24px';
        dialogTitle.style.borderBottom = '1px solid #f0f0f0';
        dialogTitle.style.fontSize = '16px';
        dialogTitle.style.fontWeight = '500';
        
        // 创建内容
        var dialogContent = document.createElement('div');
        dialogContent.className = 'confirm-content';
        dialogContent.innerText = content;
        dialogContent.style.padding = '24px';
        dialogContent.style.fontSize = '14px';
        dialogContent.style.color = '#333';
        
        // 创建按钮区域
        var dialogFooter = document.createElement('div');
        dialogFooter.className = 'confirm-footer';
        dialogFooter.style.padding = '12px 24px';
        dialogFooter.style.borderTop = '1px solid #f0f0f0';
        dialogFooter.style.textAlign = 'right';
        
        // 创建取消按钮
        var cancelBtn = document.createElement('button');
        cancelBtn.className = 'btn btn-default';
        cancelBtn.innerText = '取消';
        cancelBtn.style.marginRight = '8px';
        cancelBtn.style.padding = '6px 16px';
        cancelBtn.style.border = '1px solid #d9d9d9';
        cancelBtn.style.borderRadius = '4px';
        cancelBtn.style.backgroundColor = '#fff';
        cancelBtn.style.color = '#333';
        cancelBtn.style.fontSize = '14px';
        cancelBtn.style.cursor = 'pointer';
        
        // 创建确认按钮
        var confirmBtn = document.createElement('button');
        confirmBtn.className = 'btn btn-primary';
        confirmBtn.innerText = '确定';
        confirmBtn.style.padding = '6px 16px';
        confirmBtn.style.border = 'none';
        confirmBtn.style.borderRadius = '4px';
        confirmBtn.style.backgroundColor = '#1890ff';
        confirmBtn.style.color = '#fff';
        confirmBtn.style.fontSize = '14px';
        confirmBtn.style.cursor = 'pointer';
        
        // 添加事件监听
        cancelBtn.addEventListener('click', function() {
            document.body.removeChild(mask);
            onCancel();
        });
        
        confirmBtn.addEventListener('click', function() {
            document.body.removeChild(mask);
            onConfirm();
        });
        
        // 组装对话框
        dialogFooter.appendChild(cancelBtn);
        dialogFooter.appendChild(confirmBtn);
        dialog.appendChild(dialogTitle);
        dialog.appendChild(dialogContent);
        dialog.appendChild(dialogFooter);
        mask.appendChild(dialog);
        
        // 添加到页面
        document.body.appendChild(mask);
    }
};

// 日期工具
Utils.DateUtils = {
    // 格式化日期
    formatDate: function(date, format) {
        format = format || 'YYYY-MM-DD';
        var d = new Date(date);
        
        var year = d.getFullYear();
        var month = d.getMonth() + 1;
        var day = d.getDate();
        var hours = d.getHours();
        var minutes = d.getMinutes();
        var seconds = d.getSeconds();
        
        // 补零函数
        function padZero(num) {
            return num < 10 ? '0' + num : num;
        }
        
        // 替换格式字符串
        format = format.replace('YYYY', year);
        format = format.replace('MM', padZero(month));
        format = format.replace('DD', padZero(day));
        format = format.replace('HH', padZero(hours));
        format = format.replace('mm', padZero(minutes));
        format = format.replace('ss', padZero(seconds));
        
        return format;
    },
    
    // 获取今天的日期
    getToday: function(format) {
        return this.formatDate(new Date(), format);
    },
    
    // 获取昨天的日期
    getYesterday: function(format) {
        var yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        return this.formatDate(yesterday, format);
    },
    
    // 获取本周的开始日期（周一）
    getWeekStart: function(format) {
        var now = new Date();
        var day = now.getDay() || 7; // 转为周一为1，周日为7
        var diff = now.getDate() - day + 1; // 调整到本周一
        var weekStart = new Date(now.setDate(diff));
        return this.formatDate(weekStart, format);
    },
    
    // 获取本周的结束日期（周日）
    getWeekEnd: function(format) {
        var now = new Date();
        var day = now.getDay() || 7; // 转为周一为1，周日为7
        var diff = now.getDate() - day + 7; // 调整到本周日
        var weekEnd = new Date(now.setDate(diff));
        return this.formatDate(weekEnd, format);
    },
    
    // 获取本月的开始日期
    getMonthStart: function(format) {
        var now = new Date();
        var monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        return this.formatDate(monthStart, format);
    },
    
    // 获取本月的结束日期
    getMonthEnd: function(format) {
        var now = new Date();
        var monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);
        return this.formatDate(monthEnd, format);
    },
    
    // 计算两个日期之间的天数差
    getDaysDiff: function(date1, date2) {
        var d1 = new Date(date1);
        var d2 = new Date(date2);
        var diffTime = Math.abs(d2 - d1);
        var diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays;
    }
};

// 存储工具
Utils.Storage = {
    // 设置localStorage
    set: function(key, value) {
        try {
            if (typeof value === 'object') {
                value = JSON.stringify(value);
            }
            localStorage.setItem(key, value);
            return true;
        } catch (e) {
            console.error('设置localStorage失败:', e);
            return false;
        }
    },
    
    // 获取localStorage
    get: function(key) {
        try {
            var value = localStorage.getItem(key);
            if (value === null) {
                return null;
            }
            
            // 尝试解析JSON
            try {
                return JSON.parse(value);
            } catch (e) {
                return value;
            }
        } catch (e) {
            console.error('获取localStorage失败:', e);
            return null;
        }
    },
    
    // 删除localStorage
    remove: function(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (e) {
            console.error('删除localStorage失败:', e);
            return false;
        }
    },
    
    // 清除所有localStorage
    clear: function() {
        try {
            localStorage.clear();
            return true;
        } catch (e) {
            console.error('清除localStorage失败:', e);
            return false;
        }
    },
    
    // 设置sessionStorage
    setSession: function(key, value) {
        try {
            if (typeof value === 'object') {
                value = JSON.stringify(value);
            }
            sessionStorage.setItem(key, value);
            return true;
        } catch (e) {
            console.error('设置sessionStorage失败:', e);
            return false;
        }
    },
    
    // 获取sessionStorage
    getSession: function(key) {
        try {
            var value = sessionStorage.getItem(key);
            if (value === null) {
                return null;
            }
            
            // 尝试解析JSON
            try {
                return JSON.parse(value);
            } catch (e) {
                return value;
            }
        } catch (e) {
            console.error('获取sessionStorage失败:', e);
            return null;
        }
    },
    
    // 删除sessionStorage
    removeSession: function(key) {
        try {
            sessionStorage.removeItem(key);
            return true;
        } catch (e) {
            console.error('删除sessionStorage失败:', e);
            return false;
        }
    },
    
    // 清除所有sessionStorage
    clearSession: function() {
        try {
            sessionStorage.clear();
            return true;
        } catch (e) {
            console.error('清除sessionStorage失败:', e);
            return false;
        }
    }
};

// 网络请求工具
Utils.Request = {
    // GET请求
    get: function(url, params, headers) {
        params = params || {};
        headers = headers || {};
        
        // 构建查询字符串
        var queryString = Object.keys(params)
            .map(function(key) {
                return encodeURIComponent(key) + '=' + encodeURIComponent(params[key]);
            })
            .join('&');
        
        if (queryString) {
            url += (url.indexOf('?') === -1 ? '?' : '&') + queryString;
        }
        
        return this.request(url, { method: 'GET', headers: headers });
    },
    
    // POST请求
    post: function(url, data, headers) {
        data = data || {};
        headers = headers || {};
        
        // 默认设置Content-Type
        if (!headers['Content-Type']) {
            headers['Content-Type'] = 'application/json';
        }
        
        // 处理数据格式
        var body = null;
        if (headers['Content-Type'] === 'application/json') {
            body = JSON.stringify(data);
        } else if (headers['Content-Type'] === 'application/x-www-form-urlencoded') {
            body = Object.keys(data)
                .map(function(key) {
                    return encodeURIComponent(key) + '=' + encodeURIComponent(data[key]);
                })
                .join('&');
        } else {
            body = data;
        }
        
        return this.request(url, { method: 'POST', headers: headers, body: body });
    },
    
    // PUT请求
    put: function(url, data, headers) {
        data = data || {};
        headers = headers || {};
        
        // 默认设置Content-Type
        if (!headers['Content-Type']) {
            headers['Content-Type'] = 'application/json';
        }
        
        // 处理数据格式
        var body = headers['Content-Type'] === 'application/json' ? JSON.stringify(data) : data;
        
        return this.request(url, { method: 'PUT', headers: headers, body: body });
    },
    
    // DELETE请求
    delete: function(url, params, headers) {
        params = params || {};
        headers = headers || {};
        
        // 构建查询字符串
        var queryString = Object.keys(params)
            .map(function(key) {
                return encodeURIComponent(key) + '=' + encodeURIComponent(params[key]);
            })
            .join('&');
        
        if (queryString) {
            url += (url.indexOf('?') === -1 ? '?' : '&') + queryString;
        }
        
        return this.request(url, { method: 'DELETE', headers: headers });
    },
    
    // 通用请求方法
    request: function(url, options) {
        options = options || {};
        
        // 返回Promise
        return new Promise(function(resolve, reject) {
            // 创建XMLHttpRequest对象
            var xhr = new XMLHttpRequest();
            
            // 初始化请求
            xhr.open(options.method || 'GET', url, true);
            
            // 设置请求头
            var headers = options.headers || {};
            Object.keys(headers).forEach(function(key) {
                xhr.setRequestHeader(key, headers[key]);
            });
            
            // 设置响应类型
            if (options.responseType) {
                xhr.responseType = options.responseType;
            }
            
            // 设置超时
            if (options.timeout) {
                xhr.timeout = options.timeout;
            }
            
            // 处理成功响应
            xhr.onload = function() {
                if (xhr.status >= 200 && xhr.status < 300) {
                    // 尝试解析JSON响应
                    try {
                        var response = JSON.parse(xhr.responseText);
                        resolve(response);
                    } catch (e) {
                        resolve(xhr.responseText);
                    }
                } else {
                    reject({ status: xhr.status, statusText: xhr.statusText });
                }
            };
            
            // 处理错误
            xhr.onerror = function() {
                reject({ status: 0, statusText: 'Network Error' });
            };
            
            // 处理超时
            xhr.ontimeout = function() {
                reject({ status: 408, statusText: 'Request Timeout' });
            };
            
            // 发送请求
            xhr.send(options.body || null);
        });
    }
};

// DOM操作工具
Utils.DOMUtils = {
    // 根据选择器获取元素
    $: function(selector, context) {
        context = context || document;
        return context.querySelector(selector);
    },
    
    // 根据选择器获取所有元素
    $$: function(selector, context) {
        context = context || document;
        return Array.from(context.querySelectorAll(selector));
    },
    
    // 添加类名
    addClass: function(element, className) {
        if (element.classList) {
            element.classList.add(className);
        } else {
            element.className += ' ' + className;
        }
    },
    
    // 移除类名
    removeClass: function(element, className) {
        if (element.classList) {
            element.classList.remove(className);
        } else {
            element.className = element.className.replace(new RegExp('(^|\\s)' + className + '(\\s|$)', 'g'), ' ');
        }
    },
    
    // 判断元素是否有指定类名
    hasClass: function(element, className) {
        if (element.classList) {
            return element.classList.contains(className);
        } else {
            return new RegExp('(^|\\s)' + className + '(\\s|$)', 'g').test(element.className);
        }
    },
    
    // 切换类名
    toggleClass: function(element, className) {
        if (element.classList) {
            element.classList.toggle(className);
        } else {
            if (this.hasClass(element, className)) {
                this.removeClass(element, className);
            } else {
                this.addClass(element, className);
            }
        }
    },
    
    // 获取或设置元素属性
    attr: function(element, name, value) {
        if (value === undefined) {
            return element.getAttribute(name);
        } else {
            element.setAttribute(name, value);
            return element;
        }
    },
    
    // 移除元素属性
    removeAttr: function(element, name) {
        element.removeAttribute(name);
        return element;
    },
    
    // 获取或设置元素样式
    css: function(element, style, value) {
        if (typeof style === 'string' && value === undefined) {
            return window.getComputedStyle(element).getPropertyValue(style);
        } else {
            if (typeof style === 'string') {
                element.style[style] = value;
            } else {
                Object.keys(style).forEach(function(key) {
                    element.style[key] = style[key];
                });
            }
            return element;
        }
    },
    
    // 获取或设置元素内容
    html: function(element, html) {
        if (html === undefined) {
            return element.innerHTML;
        } else {
            element.innerHTML = html;
            return element;
        }
    },
    
    // 获取或设置元素文本内容
    text: function(element, text) {
        if (text === undefined) {
            return element.textContent || element.innerText;
        } else {
            if (element.textContent !== undefined) {
                element.textContent = text;
            } else {
                element.innerText = text;
            }
            return element;
        }
    },
    
    // 清空元素内容
    empty: function(element) {
        while (element.firstChild) {
            element.removeChild(element.firstChild);
        }
        return element;
    },
    
    // 在元素内部末尾添加内容
    append: function(parent, child) {
        if (typeof child === 'string') {
            parent.insertAdjacentHTML('beforeend', child);
        } else {
            parent.appendChild(child);
        }
        return parent;
    },
    
    // 在元素内部开头添加内容
    prepend: function(parent, child) {
        if (typeof child === 'string') {
            parent.insertAdjacentHTML('afterbegin', child);
        } else if (parent.firstChild) {
            parent.insertBefore(child, parent.firstChild);
        } else {
            parent.appendChild(child);
        }
        return parent;
    },
    
    // 在元素外部后面添加内容
    after: function(element, content) {
        if (typeof content === 'string') {
            element.insertAdjacentHTML('afterend', content);
        } else {
            element.parentNode.insertBefore(content, element.nextSibling);
        }
        return element;
    },
    
    // 在元素外部前面添加内容
    before: function(element, content) {
        if (typeof content === 'string') {
            element.insertAdjacentHTML('beforebegin', content);
        } else {
            element.parentNode.insertBefore(content, element);
        }
        return element;
    },
    
    // 移除元素
    remove: function(element) {
        if (element.parentNode) {
            element.parentNode.removeChild(element);
        }
        return element;
    }
};

// 挂载到window对象，确保全局可访问
if (typeof window !== 'undefined') {
    window.Utils = Utils;
}