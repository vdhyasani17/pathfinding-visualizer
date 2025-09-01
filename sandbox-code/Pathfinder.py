import collections
import time

class Pathfinder:

    def __init__(self, grid, startTile, endTile):
        self.grid = grid
        self.start = startTile # in the form [1,2]
        self.end = endTile # in the form [1,2]
    

    def bfs(self):
        # save: (current node, reference to prev node)
        needToTraverse = collections.deque( [(self.start, (-1,-1))] )
        visited = set()
        references = {}
        directions = [(1,0), (-1,0), (0,1), (0,-1)]
        pathExists = False
        curr = None

        while needToTraverse:
            curr, prev = needToTraverse.popleft()
            visited.add(curr)
            references[curr] = prev
            r, c = curr
            if curr == self.end:
                pathExists = True
                break

            for d in directions:
                dr, dc = r + d[0], c + d[1]
                if not dr in range(len(grid)) or not dc in range(len(grid[0])):
                    continue
                if grid[dr][dc] and not (dr,dc) in visited:
                    #nprint( (r,c), (dr,dc), visited )
                    needToTraverse.append( ((dr,dc), curr) )
        
        path = collections.deque()
        if pathExists:
            while references[curr] != (-1,-1):
                path.appendleft(curr)
                curr = references[curr]
        

        return [self.start] + list(path), len(path)+1
    

    def dfs(self):
        pathExists = False
        path = collections.deque()
        gridCopy = grid.copy()

        def rec(r, c):
            nonlocal pathExists
            if (not r in range(len(gridCopy)) or not c in range(len(gridCopy[r]))) or not gridCopy[r][c]:
                return
            elif r == self.end[0] and c == self.end[1]:
                pathExists = True
                path.appendleft((r, c))
                return
      
            gridCopy[r][c] = 0
            # up
            if not pathExists:
                rec(r-1, c)
            # down
            if not pathExists:
                rec(r+1, c)
            # left
            if not pathExists:
                rec(r, c-1)
            # right
            if not pathExists:
                rec(r, c+1)
            
            if not pathExists:
                return
            else:
                path.appendleft((r,c))

        rec(self.start[0], self.start[1])
        return path, len(path)


grid = [
 [1,1,1,1,0,1,1,1,1,1,0,0,0,0,0,1,0,0,1,1],
 [1,1,1,1,0,1,0,1,0,1,1,1,0,0,0,1,1,0,0,1],
 [0,0,1,1,1,1,1,0,1,0,1,0,1,0,1,0,0,1,0,1],
 [1,1,0,0,0,0,0,1,1,0,1,1,1,0,1,0,1,1,0,1],
 [1,1,0,0,1,1,0,0,0,1,1,0,1,0,0,0,0,0,1,0],
 [1,0,1,1,0,1,0,1,0,0,0,1,1,1,0,0,1,0,0,0],
 [1,1,1,1,0,1,0,1,1,0,1,1,1,0,0,1,1,1,1,0],
 [0,1,1,1,1,0,1,0,1,0,0,0,1,1,1,0,1,1,0,0],
 [0,0,0,0,1,1,1,1,1,1,1,0,0,0,1,1,1,1,1,1],
 [0,0,0,1,1,1,1,1,1,1,0,0,1,0,0,0,1,1,0,1],
 [1,0,1,0,0,0,1,0,0,0,1,0,0,1,1,0,1,1,0,1],
 [1,1,0,1,0,1,0,1,1,1,0,1,0,0,0,0,1,0,0,1],
 [0,0,0,1,0,1,1,1,0,1,0,1,0,1,0,0,1,1,0,1],
 [1,0,1,0,0,1,0,1,1,1,1,1,1,0,1,1,0,0,1,1],
 [0,1,0,0,0,0,1,1,0,1,1,1,0,0,1,0,0,0,0,1]
]

pf = Pathfinder(grid, (1,1), (len(grid)-1, len(grid[0])-1))
print(pf.bfs())
print(pf.dfs())
