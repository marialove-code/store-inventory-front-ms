# RBAC 权限设计

![RBAC 权限设计 v1.0](images/RBAC权限设计.png)

**怎么看：** 用户 → 角色 → 权限码（目录 M / 菜单 C / 按钮 F）。登录拿 JWT，前端拉动态菜单、用 `permission_code` 控制按钮。

前端具体实现见 [前端权限说明](前端权限说明.md)。
