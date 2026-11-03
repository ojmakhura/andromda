import { ActivatedRouteSnapshot, DetachedRouteHandle, RouteReuseStrategy } from '@angular/router';
import { Injectable } from '@angular/core';

/**
 * A route strategy allowing for explicit route reuse.
 * Used as a workaround for https://github.com/angular/angular/issues/18374
 * To reuse a given route, add `data: { reuse: true }` to the route definition.
 */
@Injectable()
export class RouteReusableStrategy extends RouteReuseStrategy {
  private readonly handles = new Map<string, DetachedRouteHandle>();

  public shouldDetach(route: ActivatedRouteSnapshot): boolean {
    return Boolean(route.routeConfig?.data?.['reuse']);
  }

  public store(route: ActivatedRouteSnapshot, detachedTree: DetachedRouteHandle | null): void {
    const key = this.key(route);
    if (!key) {
      return;
    }
    if (detachedTree) {
      this.handles.set(key, detachedTree);
    } else {
      this.handles.delete(key);
    }
  }

  public shouldAttach(route: ActivatedRouteSnapshot): boolean {
    const key = this.key(route);
    return Boolean(key && this.handles.has(key));
  }

  public retrieve(route: ActivatedRouteSnapshot): DetachedRouteHandle | null {
    const key = this.key(route);
    return (key && this.handles.get(key)) || null;
  }

  private key(route: ActivatedRouteSnapshot): string | null {
    return route.routeConfig?.data?.['reuse'] ? route.pathFromRoot.map((r) => r.url.join('/')).join('/') : null;
  }

  public shouldReuseRoute(future: ActivatedRouteSnapshot, curr: ActivatedRouteSnapshot): boolean {
    // Reuse the route if the RouteConfig is the same, or if both routes use the
    // same component, because the latter can have different RouteConfigs.
    return (
      future.routeConfig === curr.routeConfig ||
      Boolean(future.routeConfig?.component && future.routeConfig?.component === curr.routeConfig?.component)
    );
  }
}
