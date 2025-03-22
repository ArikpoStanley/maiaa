import { injectable } from 'tsyringe';
import { Cacheable } from 'cacheable';
import { Keyv } from 'keyv';
import { LRUCache } from 'lru-cache'

export type CacheNamespaces = "cognitoUserInfo" | "other"

@injectable()
export class CacheService {

    private cacheMap: Map<CacheNamespaces, Cacheable>  = new Map()

    constructor(){}

    async get(namespace: CacheNamespaces, key: string): Promise<any> {
        return await this.cacheMap.get(namespace)?.get(key)
      }
    
    async set(namespace: CacheNamespaces, key: string, value: any): Promise<void> {

        let cache = this.cacheMap.get(namespace)
        if(!cache) {
            cache = this.getCacheInstance(namespace) ;
            this.cacheMap.set(namespace, cache)
        }
        await cache.set(key, value);
      }
    
    async delete(namespace: CacheNamespaces, key: string): Promise<void> {
        await this.cacheMap.get(namespace)?.delete(key);
    }

    private getCacheInstance(_namespace: CacheNamespaces) {
        //todo: create different cache based on namespace
        const primary = new Keyv({store: new LRUCache({
            max: 10000
        })});
        return new Cacheable({primary})
    }

}